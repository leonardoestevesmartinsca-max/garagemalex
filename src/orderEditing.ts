import {doc, getDocFromServer, runTransaction, updateDoc, where} from 'firebase/firestore';
import {base, ref, db, role, email, list, move, created, updated} from './data';
import {reverse} from './reversals';
import {isOpen, money, today} from './domain';

type StockLine = {lotId:string; qty:number};
type OfficeLine = {name:string; qty:number; unitCost:number};
const samePart = (a:OfficeLine,b:OfficeLine) => a.name === b.name && a.qty === b.qty && a.unitCost === b.unitCost;

export async function editOpenOrder(id:string, details:Record<string,any>, stock:StockLine[], office:OfficeLine[], reason:string) {
  if (details.mode === 'indefinido') {
    details.executor = '';
    details.executorName = details.executorName?.trim() || 'A definir';
    details.location = details.location?.trim() || 'A definir';
  }
  if (!['admin','gerente'].includes(role)) throw Error('Apenas administrador ou gerente pode editar a OS.');
  if (!reason.trim()) throw Error('Informe o motivo da correção.');
  if (stock.length + office.length > 10 || new Set(stock.map(s=>s.lotId)).size !== stock.length ||
      stock.some(s=>!s.lotId || !Number.isSafeInteger(s.qty) || s.qty<1) ||
      office.some(p=>!p.name.trim() || p.name.length>40 || !Number.isSafeInteger(p.qty) || p.qty<1 || !Number.isSafeInteger(p.unitCost) || p.unitCost<1))
    throw Error('Confira as peças. A OS aceita até 10 itens.');
  const total = details.labor + office.reduce((sum,p)=>sum+p.qty*p.unitCost,0);
  if (!Number.isSafeInteger(total) || !Number.isInteger(details.installments) || details.installments<1 || details.installments>12 ||
      (total>0 && (total<details.installments || !details.paymentMethod || !/^\d{4}-\d{2}-\d{2}$/.test(details.dueDate))))
    throw Error('Confira valores, parcelas e vencimento.');
  details.paymentMethod = details.paymentMethod || 'nao_informado';
  details.dueDate = details.dueDate || '';
  const orderRef = ref('orders',id);
  const [orderSnapshot,bills,payments,reservations] = await Promise.all([
    getDocFromServer(orderRef), list('payables',[where('orderId','==',id)]),
    list('payments',[where('orderId','==',id)]), list('reservations',[where('orderId','==',id)]),
  ]);
  const order = orderSnapshot.data();
  if (!order || !isOpen(order.status) || order.deleted || order.cancelled) throw Error('Somente OS abertas podem ser editadas.');
  if (bills.some(b=>b.paid) || payments.length) throw Error('Esta OS já possui pagamento. A edição está bloqueada.');
  if (reservations.some(r=>r.remaining>0)) throw Error('Libere as reservas da OS antes de editar as peças.');
  if (order.editPending) throw Error('Uma correção desta OS está em andamento. Aguarde a conclusão e atualize a página.');
  const version = (order.editVersion || 0)+1, editId = id+'-v'+version, editRef = ref('orderEdits',editId);
  const number = order.sequence ? String(order.sequence).padStart(4,'0') : id.slice(0,7);
  const component = ('OS '+number+' · Mão de obra: '+money(details.labor)+
    office.map(p=>' · '+p.name+': '+p.qty+' × '+money(p.unitCost)+' = '+money(p.qty*p.unitCost)).join('')+
    ' · Total: '+money(total)).slice(0,1000);
  await runTransaction(db!,async tx=>{
    const current = (await tx.get(orderRef)).data();
    if (!current || !isOpen(current.status) || current.editPending || current.editVersion !== order.editVersion)
      throw Error('A OS foi alterada. Atualize a página antes de editar.');
    const next = {...details,laborBilled:details.labor>0,billTotal:total,billComponent:component,
      editVersion:version,lastEditId:editId,editPending:true};
    tx.set(editRef,{orderId:id,version,reason:reason.trim(),status:'pendente',details:next,
      stock,office,actor:email,...created()});
    tx.update(orderRef,{...next,...updated()});
  });
  await applyPendingOrderEdit(editId);
}

export async function applyPendingOrderEdit(editId:string) {
  if (!['admin','gerente'].includes(role)) return;
  const editRef = ref('orderEdits',editId), entry = (await getDocFromServer(editRef)).data();
  if (!entry || entry.status !== 'pendente') return;
  const id:string = entry.orderId, stock:StockLine[]=entry.stock, office:OfficeLine[]=entry.office;
  const orderRef = ref('orders',id), order = (await getDocFromServer(orderRef)).data();
  if (!order || !isOpen(order.status) || !order.editPending || order.lastEditId !== editId)
    throw Error('A correção da OS não pode continuar.');
  const desired = new Map(stock.map(s=>[s.lotId,s.qty]));
  const currentMoves = (await list('movements',[where('orderId','==',id)]))
    .filter(m=>m.kind==='consumo' && m.qty>(m.reversed||0));
  const current = new Map<string,number>();
  for (const m of currentMoves) current.set(m.lotId,(current.get(m.lotId)||0)+m.qty-(m.reversed||0));
  for (const lotId of new Set([...current.keys(),...desired.keys()])) {
    let delta = (desired.get(lotId)||0)-(current.get(lotId)||0);
    if (delta<0) {
      for (const m of currentMoves.filter(m=>m.lotId===lotId)) {
        if (delta===0) break;
        const qty = Math.min(-delta,m.qty-(m.reversed||0));
        if (qty>0) { await reverse(m.id,qty,today()>m.date?today():m.date,'Correção da OS '+id); delta+=qty; }
      }
    } else if (delta>0) await move('consumo',lotId,delta,today()>order.date?today():order.date,id);
  }
  const parts = (await list('externalItems',[where('orderId','==',id)])).filter(p=>!p.cancelled);
  const matched = new Set<number>();
  for (const part of parts) {
    const match = office.findIndex((p,i)=>!matched.has(i) && samePart(p,{name:part.name,qty:part.qty,unitCost:part.unitCost}) && part.supplierName === (order.executorName||order.location) && part.date === order.date && part.installments === order.installments && part.paymentMethod === order.paymentMethod && part.dueDate === order.dueDate);
    if (match>=0) { matched.add(match); continue; }
    await runTransaction(db!,async tx=>{
      const target = ref('externalItems',part.id), [currentPart,currentOrder] = await Promise.all([tx.get(target),tx.get(orderRef)]);
      const old = currentPart.data(), os = currentOrder.data();
      if (!old || old.cancelled) return;
      if (!os || !isOpen(os.status) || os.lastEditId!==editId) throw Error('OS alterada durante a correção.');
      tx.update(target,{cancelled:true,...updated()});
      tx.update(orderRef,{directCost:os.directCost-old.qty*old.unitCost,lastEditExternalId:part.id,...updated()});
    });
  }
  for (let i=0;i<office.length;i++) {
    if (matched.has(i)) continue;
    const line=office[i], partRef=ref('externalItems',editId+'-piece-'+i);
    await runTransaction(db!,async tx=>{
      if ((await tx.get(partRef)).exists()) return;
      const os=(await tx.get(orderRef)).data();
      if (!os || !isOpen(os.status) || os.lastEditId!==editId) throw Error('OS alterada durante a correção.');
      tx.set(partRef,{orderId:id,name:line.name,brand:'',qty:line.qty,unitCost:line.unitCost,
        date:os.date,supplierName:os.executorName||os.location,installments:os.installments,
        paymentMethod:os.paymentMethod,dueDate:os.dueDate,billingPosted:true,...created()});
      tx.update(orderRef,{directCost:(os.directCost||0)+line.qty*line.unitCost,lastExternalId:partRef.id,...updated()});
    });
  }
  for (const bill of await list('payables',[where('orderId','==',id)])) {
    if (bill.paid) throw Error('Uma parcela foi paga durante a edição.');
    if (!bill.cancelled && bill.sourceId !== editId) await updateDoc(ref('payables',bill.id),{cancelled:true,...updated()});
  }
  const fresh = (await getDocFromServer(orderRef)).data()!;
  const installments = fresh.installments || 1, total = fresh.billTotal;
  for (let i=0;i<installments && total>0;i++) {
    const due = new Date(fresh.dueDate+'T12:00:00Z');
    const day=due.getUTCDate(); due.setUTCDate(1); due.setUTCMonth(due.getUTCMonth()+i);
    due.setUTCDate(Math.min(day,new Date(Date.UTC(due.getUTCFullYear(),due.getUTCMonth()+1,0)).getUTCDate()));
    const billRef = ref('payables',editId+'-bill-'+(i+1));
    await runTransaction(db!,async tx=>{
      if ((await tx.get(billRef)).exists()) return;
      tx.set(billRef,{purchaseId:'',orderId:id,sourceId:editId,componentType:'os_edicao',
        supplierName:fresh.executorName||fresh.location,responsible:fresh.executorName||fresh.location,
        component:fresh.billComponent,amount:Math.floor(total/installments)+(i<total%installments?1:0),
        installment:i+1,installments,dueDate:due.toISOString().slice(0,10),paymentMethod:fresh.paymentMethod,
        paid:false,...created()});
    });
  }
  for (const [field,type,suffix] of [
    ['partWarranty','instalacao','pecas'],['laborWarranty','servico','mao-de-obra'],
  ]) {
    const warrantyId = `osw-${id}-${suffix}`;
    const matching = (await list('warranties',[where('orderId','==',id)])).filter(w=>w.type===type);
    const warranty = matching.find(w=>!w.cancelled) || matching.find(w=>w.id===warrantyId);
    const endDate = fresh[field] || '';
    if (warranty) {
      await updateDoc(ref('warranties',warranty.id),{assetId:fresh.assetId,date:fresh.date,
        endDate:endDate,issuer:fresh.executorName||fresh.location,
        cancelled:!endDate,...updated()});
    } else if (endDate) {
      await runTransaction(db!,async tx=>{
        const target=ref('warranties',warrantyId);
        if ((await tx.get(target)).exists()) return;
        tx.set(target,{assetId:fresh.assetId,orderId:id,issuer:fresh.executorName||fresh.location,
          type,date:fresh.date,endDate,coverage:(type==='instalacao'?'Peças':'Mão de obra')+' da OS '+
          (fresh.sequence?String(fresh.sequence).padStart(4,'0'):id.slice(0,7)),...created()});
      });
    }
  }
  await runTransaction(db!,async tx=>{
    const [os,plan]=await Promise.all([tx.get(orderRef),tx.get(editRef)]);
    if (plan.data()?.status!=='pendente') return;
    if (os.data()?.lastEditId!==editId) throw Error('A edição foi substituída.');
    tx.update(editRef,{status:'concluida',...updated()});
    tx.update(orderRef,{editPending:false,...updated()});
  });
}
export async function resumePendingOrderEdits() {
  if (!['admin','gerente'].includes(role)) return;
  for (const edit of await list('orderEdits',[where('status','==','pendente')]))
    await applyPendingOrderEdit(edit.id);
}
