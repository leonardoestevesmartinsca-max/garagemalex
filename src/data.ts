import { isOpen, money, today } from "./domain";
import { initializeApp } from "firebase/app";
import {
  connectAuthEmulator,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  reload,
  sendPasswordResetEmail,
  signOut,
  EmailAuthProvider,
  reauthenticateWithCredential,
  type User,
} from "firebase/auth";
import {
  connectFirestoreEmulator,
  writeBatch,
  getFirestore,
  collection,
  doc,
  getDocFromServer,
  getDocsFromServer,
  query,
  limit,
  startAfter,
  where,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  deleteDoc,
  type QueryConstraint,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
export const settings = import.meta.env;
const project = settings.VITE_FIREBASE_PROJECT_ID;
export const ready = !!(
  project &&
  settings.VITE_FIREBASE_API_KEY &&
  settings.VITE_FIREBASE_APP_ID &&
  settings.VITE_ORG_ID
);
const app = ready
  ? initializeApp({
      projectId: project,
      apiKey: settings.VITE_FIREBASE_API_KEY,
      appId: settings.VITE_FIREBASE_APP_ID,
      authDomain: project === "garagem-57fb0" ? settings.VITE_FIREBASE_AUTH_DOMAIN : project + ".firebaseapp.com",
      ...(project === "garagem-57fb0" && {
        storageBucket: settings.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: settings.VITE_FIREBASE_MESSAGING_SENDER_ID,
      }),
    })
  : null;
const auth = app ? getAuth(app) : null,
  db = app ? getFirestore(app) : null;
if (
  import.meta.env.DEV &&
  settings.VITE_USE_EMULATORS === "true" &&
  auth &&
  db
) {
  connectAuthEmulator(auth, "http://127.0.0.1:9198", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8180);
}
export const org = settings.VITE_ORG_ID;
export const login = (email: string, password: string) =>
  signInWithEmailAndPassword(auth!, email, password);
export async function register(email: string, password: string) {
  const result = await createUserWithEmailAndPassword(auth!, email, password);
  await sendEmailVerification(result.user);
  return result;
}
export async function refreshVerifiedEmail() {
  if (!auth?.currentUser) return false;
  await reload(auth.currentUser);
  return auth.currentUser.emailVerified;
}
async function provisionMember(user: User) {
  if (!db || !user.email || !user.emailVerified) return false;
  const memberRef = ref("members", user.uid);
  const inviteRef = ref("invites", user.email.toLowerCase());
  return runTransaction(db, async (tx) => {
    const currentMember = await tx.get(memberRef);
    if (currentMember.exists()) return currentMember.data().active === true;
    const inviteDoc = await tx.get(inviteRef);
    const invite = inviteDoc.data();
    if (inviteDoc.exists() && (invite?.active !== true || invite.email !== user.email!.toLowerCase())) return false;
    tx.set(memberRef, {
      email: user.email!.toLowerCase(),
      role: invite?.role || "mecanico",
      active: true,
      ...created(),
    });
    return true;
  });
}
export const reset = (email: string) => sendPasswordResetEmail(auth!, email);
export const resendVerification = () => auth?.currentUser ? sendEmailVerification(auth.currentUser) : Promise.reject(new Error("Entre novamente para reenviar o e-mail."));
export const logout = () => signOut(auth!);
export let role = "",
  email = "";
const base = (c: string) => collection(db!, "organizations", org, c);
const ref = (c: string, id: string) => doc(base(c), id);
export function observe(callback: (state: string) => void) {
  if (!auth) {
    callback("login");
    return;
  }
  onAuthStateChanged(auth, async (user) => {
    role = "";
    email = user?.email || "";
    if (!user) {
      callback("login");
      return;
    }
    if (!user.emailVerified) {
      callback("verify-email");
      return;
    }
    try {
      let member = (await getDocFromServer(ref("members", user.uid))).data();
      if (!member) {
        const joined = await provisionMember(user);
        if (joined) member = (await getDocFromServer(ref("members", user.uid))).data();
      }
      if (auth?.currentUser?.uid !== user.uid) return;
      if (member?.active) {
        role = member.role;
        callback("ok");
      } else callback("pending");
    } catch {
      callback("access-error");
    }
  });
}
export type Row = { id: string; [key: string]: any };
// Cada mudança de estrutura recebe uma etapa idempotente. Nunca inferir valores financeiros.
const schemaVersion = 1;
let migrationTask: Promise<void> | null = null;
export function migrateExistingRecords(): Promise<void> {
  if (role !== "admin") return Promise.resolve();
  if (migrationTask) return migrationTask;
  migrationTask = (async () => {
    const marker = ref("settings", "schemaMigration");
    const current = await getDocFromServer(marker);
    if (current.exists() && current.data().version >= schemaVersion) return;
    // Versão 1: contas antigas não continham a forma de pagamento. O valor
    // explícito evita assumir PIX, boleto ou qualquer meio que não foi informado.
    const bills = await list("payables");
    for (const bill of bills) {
      if (bill.paymentMethod || bill.cancelled) continue;
      await runTransaction(db!, async tx => {
        const target = ref("payables", bill.id);
        const snapshot = await tx.get(target);
        if (!snapshot.exists() || snapshot.data().paymentMethod || snapshot.data().cancelled) return;
        tx.update(target, {paymentMethod: "nao_informado", ...updated()});
      });
    }
    await runTransaction(db!, async tx => {
      const latest = await tx.get(marker);
      if ((latest.data()?.version || 0) >= schemaVersion) return;
      tx.set(marker, {version: schemaVersion, ...(latest.exists() ? updated() : created())}, {merge: true});
    });
  })().finally(() => { migrationTask = null; });
  return migrationTask;
}
export async function list(
  c: string,
  filters: QueryConstraint[] = [],
): Promise<Row[]> {
  const rows: Row[] = [];
  let cursor: QueryDocumentSnapshot | undefined;
  do {
    const constraints =
      role === "mecanico" && c === "orders"
        ? [where("executor", "==", email)]
        : [];
    const page = await getDocsFromServer(
      query(
        base(c),
        ...filters,
        ...constraints,
        ...(cursor ? [startAfter(cursor)] : []),
        limit(200),
      ),
    );
    rows.push(...page.docs.map((d) => ({ ...d.data(), id: d.id })));
    cursor = page.size === 200 ? page.docs.at(-1) : undefined;
  } while (cursor);
  return rows;
}
const updated = () => ({
  updatedBy: auth!.currentUser!.uid,
  updatedAt: serverTimestamp(),
});
const created = () => ({
  ...updated(),
  createdBy: auth!.currentUser!.uid,
  createdAt: serverTimestamp(),
});
export async function create(c: string, data: Record<string, any>) {
  const id = c === "assets" ? data.plate : c === "parts" ? data.sku : c === "invites" ? data.email.toLowerCase() : null;
  const target = id ? ref(c, id) : doc(base(c));
  if (id) {
    await runTransaction(db!, async (tx) => {
      if ((await tx.get(target)).exists())
        throw Error("Identificador já cadastrado.");
      tx.set(target, { ...data, ...created() });
    });
  } else await setDoc(target, { ...data, ...created() });
}
export async function edit(c: string, id: string, data: Record<string, any>) {
  await updateDoc(ref(c, id), { ...data, ...updated() });
}
export async function move(
  kind: "entrada" | "consumo",
  source: string,
  qty: number,
  date: string,
  orderId = "",
) {
  if (!navigator.onLine)
    throw Error("É necessária conexão para movimentar o estoque.");
  const movement = doc(base("movements"));
  await runTransaction(db!, async (tx) => {
    const target = ref(kind === "entrada" ? "purchases" : "lots", source),
      item = (await tx.get(target)).data();
    if (!item || !Number.isSafeInteger(qty) || qty <= 0)
      throw Error("Quantidade inválida.");
    let lotId = source,
      purchaseId = item.purchaseId;
    if (kind === "entrada") {
      if (item.received + qty > item.qty)
        throw Error("Quantidade superior ao saldo do pedido.");
      lotId = movement.id;
      purchaseId = source;
      tx.set(ref("lots", lotId), {
        purchaseId,
        partId: item.partId,
        received: qty,
        balance: qty,
        unitCost: item.unitCost,
        lastMove: movement.id,
        date,
        ...created(),
      });
      tx.update(target, {
        received: item.received + qty,
        lastMove: movement.id,
        ...updated(),
      });
    } else {
      const order = ref("orders", orderId),
        os = (await tx.get(order)).data();
      if (
        !os ||
        !isOpen(os.status) ||
        qty > item.balance - (item.reserved || 0)
      )
        throw Error("Confira a OS e o saldo atual do lote.");
      tx.update(target, {
        balance: item.balance - qty,
        lastMove: movement.id,
        ...updated(),
      });
      tx.update(order, {
        materials: os.materials + qty * item.unitCost,
        lastMove: movement.id,
        ...updated(),
      });
    }
    tx.set(movement, {
      kind,
      lotId,
      purchaseId,
      orderId,
      qty,
      date,
      ...created(),
    });
  });
}
export { db, auth, base, ref, created, updated };
export async function complete(
  id: string,
  date: string,
  planId: string,
  km: number,
) {
  const knownExternalItems = await list("externalItems", [
    where("orderId", "==", id),
  ]);
  const knownMovements = await list("movements", [where("orderId", "==", id)]);
  const partPayableRefs = new Map<string, ReturnType<typeof doc>[]>();
  for (const part of knownExternalItems.filter(part => !part.cancelled)) {
    const installments = part.installments || 1;
    partPayableRefs.set(
      part.id,
      Array.from({ length: installments }, () => doc(base("payables"))),
    );
  }
  const laborPayable = doc(base("payables"));
  await runTransaction(db!, async (tx) => {
    const target = ref("orders", id),
      order = (await tx.get(target)).data();
    if (!order || !isOpen(order.status) || order.editPending || date < order.date)
      throw Error("Confira a situação da OS e a data da conclusão.");
    const externalTotal = knownExternalItems.filter(part => !part.cancelled).reduce(
      (sum, part) => sum + part.qty * part.unitCost,
      0,
    );
    if (order.initialMoveIds?.some((moveId: string) => !knownMovements.some(move => move.id === moveId)) ||
        order.initialExternalIds?.some((partId: string) => !knownExternalItems.some(part => part.id === partId)) || externalTotal !== (order.directCost || 0))
      throw Error("As peças da oficina foram alteradas. Tente concluir a OS novamente.");
    if (planId) {
      const targetPlan = ref("plans", planId),
        p = (await tx.get(targetPlan)).data();
      if (
        !p ||
        p.assetId !== order.assetId ||
        p.type !== order.type ||
        p.date > date ||
        km < p.km ||
        (p.intervalKm && km < 0)
      )
        throw Error("Confira o plano, a data e o odômetro de conclusão.");
      tx.update(targetPlan, { date, km, lastOrderId: id, ...updated() });
    }
    tx.update(target, {
      status: "concluida",
      completedDate: date,
      exitKm: km,
      ...(planId ? { planId } : {}),
      ...updated(),
    });
    const workshop = order.executorName || order.location;
    for (const part of knownExternalItems) {
      if (part.cancelled || part.billingPosted) continue;
      const total = part.qty * part.unitCost;
      const installments = part.installments || 1;
      const installmentBase = Math.floor(total / installments);
      const remainder = total % installments;
      const [year, month, day] = (part.dueDate || part.date).split("-").map(Number);
      for (let i = 0; i < installments; i++) {
        const due = new Date(Date.UTC(year, month - 1 + i, 1));
        const lastDay = new Date(
          Date.UTC(due.getUTCFullYear(), due.getUTCMonth() + 1, 0),
        ).getUTCDate();
        due.setUTCDate(Math.min(day, lastDay));
        const amount = installmentBase + (i < remainder ? 1 : 0);
        if (amount <= 0) continue;
        const detail =
          "Parcela " +
          (i + 1) +
          "/" +
          installments +
          " · Peça: " +
          part.name +
          (part.brand ? " · " + part.brand : "") +
          " — " +
          part.qty +
          " × " +
          money(part.unitCost) +
          " = " +
          money(total);
        tx.set(partPayableRefs.get(part.id)![i], {
          purchaseId: "",
          orderId: id,
          sourceId: part.id,
          componentType: "peca",
          supplierName: part.supplierName || workshop,
          responsible: workshop,
          component: detail,
          amount,
          installment: i + 1,
          installments,
          dueDate: due.toISOString().slice(0, 10),
          paymentMethod: part.paymentMethod || "boleto",
          paid: false,
          ...created(),
        });
      }
    }
    if (order.mode === "externa" && order.labor > 0 && !order.laborBilled) {
      tx.set(laborPayable, {
        purchaseId: "",
        orderId: id,
        sourceId: "labor",
        componentType: "mao_de_obra",
        supplierName: workshop,
        responsible: workshop,
        component: "Mão de obra — " + order.description,
        amount: order.labor,
        installment: 1,
        installments: 1,
        dueDate: order.dueDate || date,
        paymentMethod: order.paymentMethod || "boleto",
        paid: false,
        ...created(),
      });
    }
  });
}
export async function external(id: string, v: Record<string, any>) {
  const installments = v.paymentTerms === "parcelado" ? Number(v.installments) : 1;
  if (!Number.isInteger(installments) || installments < 1 || installments > 12)
    throw Error("Informe entre 1 e 12 parcelas.");
  const total = v.qty * v.unitCost;
  if (total > 0 && total < installments)
    throw Error("O valor da peça deve cobrir ao menos um centavo em cada parcela.");
  const partData = { ...v };
  delete partData.paymentTerms;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.dueDate) || !v.paymentMethod) throw Error("Informe forma e vencimento do pagamento.");
  const part = doc(base("externalItems")),
    target = ref("orders", id);
  const payableRefs = Array.from({length: installments}, () => doc(base("payables")));
  await runTransaction(db!, async (tx) => {
    const o = (await tx.get(target)).data();
    if (!o || !isOpen(o.status)) throw Error("Aguarde a geração das cobranças da OS.");
    tx.set(part, { ...partData, installments, billingPosted: total > 0, orderId: id, ...created() });
    for (let i = 0; i < installments && total > 0; i++) {
      const [year, month, day] = v.dueDate.split("-").map(Number);
      const due = new Date(Date.UTC(year, month - 1 + i, 1));
      due.setUTCDate(Math.min(day, new Date(Date.UTC(due.getUTCFullYear(), due.getUTCMonth() + 1, 0)).getUTCDate()));
      tx.set(payableRefs[i], {purchaseId: "", orderId: id, sourceId: part.id, componentType: "peca", supplierName: v.supplierName || o.executorName || o.location, responsible: o.executorName || o.location, component: "Peça: " + v.name + " — " + v.qty + " × " + money(v.unitCost), amount: Math.floor(total / installments) + (i < total % installments ? 1 : 0), installment: i + 1, installments, dueDate: due.toISOString().slice(0, 10), paymentMethod: v.paymentMethod, paid: false, ...created()});
    }
    tx.update(target, {
      directCost: (o.directCost || 0) + v.qty * v.unitCost,
      lastExternalId: part.id,
      ...updated(),
    });
  });
}
export async function importFleet(data: Record<string, any>[]) {
  await runTransaction(db!, async (tx) => {
    const targets = data.map((r) => ref("assets", r.plate));
    const found = await Promise.all(targets.map((target) => tx.get(target)));
    if (found.some((d) => d.exists()))
      throw Error("Há placas já cadastradas. Nenhum ativo foi importado.");
    targets.forEach((target, i) =>
      tx.set(target, { ...data[i], ...created() }),
    );
  });
}
export async function purchaseLines(lines: Record<string, any>[], supplierName?: string, terms?: {responsible: string; installments: number; dueDate: string; paymentMethod: string}) {
  const batch = writeBatch(db!),
    orderRef = doc(base("purchases")).id;
  if (supplierName !== undefined) {
    if (!supplierName.trim()) throw Error("Informe o nome do fornecedor.");
    const supplier = doc(base("suppliers"));
    batch.set(supplier, {name: supplierName, contact: "", city: "", taxId: "", ...created()});
    lines = lines.map(row => ({...row, supplierId: supplier.id}));
  }
  if (terms && (!terms.responsible.trim() || !Number.isInteger(terms.installments) || terms.installments < 1 || terms.installments > 36 || !/^\d{4}-\d{2}-\d{2}$/.test(terms.dueDate) || !terms.paymentMethod)) throw Error("Confira responsável, vencimento e parcelas (1 a 36).");
  for (const row of lines) {
    const purchaseRef = doc(base("purchases"));
    batch.set(purchaseRef, {
      ...row,
      orderRef,
      received: 0,
      lastMove: "",
      ...created(),
    });
    if (terms) {
      const total = row.qty * row.unitCost - (row.discount || 0) + (row.freight || 0);
      if (total < terms.installments) throw Error("O valor deve permitir parcelas de pelo menos um centavo.");
      const [year, month, day] = terms.dueDate.split("-").map(Number);
      for (let i = 0; i < terms.installments; i++) {
        const date = new Date(Date.UTC(year, month - 1 + i, 1));
        const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
        date.setUTCDate(Math.min(day, lastDay));
        batch.set(doc(base("payables")), {
          purchaseId: purchaseRef.id, supplierName: row.supplierName, responsible: terms.responsible,
          amount: Math.floor(total / terms.installments) + (i < total % terms.installments ? 1 : 0),
          installment: i + 1, installments: terms.installments, dueDate: date.toISOString().slice(0,10),
          paymentMethod: terms.paymentMethod, paid: false, ...created()
        });
      }
    }
  }
  await batch.commit();
}

export async function periodData(c: string, start: string, end: string) {
  if (c === "orders") {
    const groups = await Promise.all([
      list(c, [where("status", "in", ["aberta", "agendada", "em_execucao"])]),
      list(c, [
        where("completedDate", ">=", start),
        where("completedDate", "<=", end),
      ]),
    ]);
    return [...new Map(groups.flat().map((r) => [r.id, r])).values()];
  }
  if (c === "movements" || c === "payments" || c === "refunds")
    return list(c, [where("date", ">=", start), where("date", "<=", end)]);
  return list(c);
}
export const itemsForOrder = (id: string) =>
  list("externalItems", [where("orderId", "==", id)]);

export async function alertSettings(): Promise<Row[]> {
  const d = await getDocFromServer(ref("settings", "alerts"));
  return d.exists() ? [{ ...d.data(), id: d.id }] : [];
}
export const reservationsForOrder = (id: string) =>
  list("reservations", [where("orderId", "==", id)]);

export type StockPartLine = {lotId: string; qty: number};
export type OfficePartLine = {name: string; qty: number; unitCost: number};
export async function openOrder(order: Record<string, any>, stock: StockPartLine[], office: OfficePartLine[]) {
  if (order.mode === "indefinido") {
    order.executor = "";
    order.executorName = order.executorName?.trim() || "A definir";
    order.location = order.location?.trim() || "A definir";
  }
  if (stock.length + office.length > 10) throw Error("Selecione até 10 peças por OS.");
  if (new Set(stock.map(line => line.lotId)).size !== stock.length ||
      stock.some(line => !line.lotId || !Number.isSafeInteger(line.qty) || line.qty < 1) ||
      office.some(line => !line.name.trim() || line.name.trim().length > 40 || !Number.isSafeInteger(line.qty) || line.qty < 1 || !Number.isSafeInteger(line.unitCost) || line.unitCost < 1))
    throw Error("Confira as peças e quantidades da OS.");
  const installments = Number(order.installments || 1);
  const officeTotal = office.reduce((sum, line) => sum + line.qty * line.unitCost, 0);
  const payableTotal = order.labor + officeTotal;
  if (!Number.isSafeInteger(payableTotal) || !Number.isInteger(installments) || installments < 1 || installments > 12 ||
      (payableTotal > 0 && payableTotal < installments) || (payableTotal > 0 && (!order.paymentMethod || !/^\d{4}-\d{2}-\d{2}$/.test(order.dueDate))))
    throw Error("Confira forma, parcelas e vencimento do pagamento.");
  order.paymentMethod = order.paymentMethod || "nao_informado";
  order.dueDate = order.dueDate || "";
  const target = doc(base("orders"));
  const counter = ref("counters", "orders");
  const stockRefs = stock.map(() => doc(base("movements")));
  const officeRefs = office.map(() => doc(base("externalItems")));
  const preflight = await Promise.all(stock.map(line => getDocFromServer(ref("lots", line.lotId))));
  stock.forEach((line, i) => {
    const lot = preflight[i].data();
    if (!lot || line.qty > lot.balance - (lot.reserved || 0)) throw Error("Saldo insuficiente para uma das peças do estoque.");
  });
  const sequence = await runTransaction(db!, async tx => {
    const current = (await tx.get(counter)).data();
    const sequence = (current?.value || 0) + 1;
    tx.set(counter, {value: sequence, orderId: target.id});
    tx.set(target, {...order, laborBilled: order.labor > 0, sequence, materials: 0,
      lastMove: "", initialMoveIds: stockRefs.map(item => item.id),
      initialStockLines: stock.map((line, i) => ({id: stockRefs[i].id, lotId: line.lotId, qty: line.qty})),
      directCost: 0, lastExternalId: "",
      initialExternalIds: officeRefs.map(item => item.id),
      initialOfficeLines: office.map((line, i) => ({id: officeRefs[i].id, name: line.name.trim(), qty: line.qty, unitCost: line.unitCost})),
      billTotal: payableTotal,
      billComponent: ("OS " + String(sequence).padStart(4, "0") + " · Mão de obra: " + money(order.labor) +
        office.map(line => " · " + line.name.trim() + ": " + line.qty + " × " + money(line.unitCost) + " = " + money(line.qty * line.unitCost)).join("") +
        " · Total: " + money(payableTotal)).slice(0, 1000), ...created()});
    return sequence;
  });
  try { await postPendingOrderBills(target.id); }
  catch (error) {
    console.warn("OS criada; peças ou cobrança serão retomadas no próximo acesso:", error);
    return {billingPending: true, sequence};
  }
  return {billingPending: false, sequence};
}
export async function postPendingOrderBills(id: string) {
  if (!['admin','gerente'].includes(role)) return;
  const snapshot = await getDocFromServer(ref("orders", id));
  const order = snapshot.data();
  if (!order?.billComponent || order.deleted || order.cancelled || (await getDocFromServer(ref("orderBilling", id))).exists()) return;
  for (const line of order.initialStockLines || []) {
    const movement = ref("movements", line.id);
    await runTransaction(db!, async tx => {
      if ((await tx.get(movement)).exists()) return;
      const lotRef = ref("lots", line.lotId), orderRef = ref("orders", id);
      const [lotSnapshot, orderSnapshot] = await Promise.all([tx.get(lotRef), tx.get(orderRef)]);
      const lot = lotSnapshot.data(), os = orderSnapshot.data();
      if (!lot || !os || !isOpen(os.status) || line.qty > lot.balance - (lot.reserved || 0))
        throw Error("Saldo insuficiente para concluir as peças do estoque da OS.");
      tx.update(lotRef, {balance: lot.balance - line.qty, lastMove: line.id, ...updated()});
      tx.update(orderRef, {materials: (os.materials || 0) + line.qty * lot.unitCost, lastMove: line.id, ...updated()});
      tx.set(movement, {kind: "consumo", lotId: line.lotId, orderId: id, purchaseId: lot.purchaseId,
        qty: line.qty, date: order.date, ...created()});
    });
  }
  for (const line of order.initialOfficeLines || []) {
    const part = ref("externalItems", line.id);
    await runTransaction(db!, async tx => {
      if ((await tx.get(part)).exists()) return;
      const os = (await tx.get(ref("orders", id))).data();
      if (!os || !isOpen(os.status)) throw Error("A OS precisa estar aberta para registrar as peças da oficina.");
      tx.set(part, {orderId: id, name: line.name, brand: "", qty: line.qty, unitCost: line.unitCost,
        date: order.date, supplierName: order.executorName || order.location, installments: order.installments,
        paymentMethod: order.paymentMethod, dueDate: order.dueDate, billingPosted: true, ...created()});
      tx.update(ref("orders", id), {directCost: (os.directCost || 0) + line.qty * line.unitCost,
        lastExternalId: line.id, ...updated()});
    });
  }
  const installments = order.installments || 1;
  const total = order.billTotal;
  for (let i = 0; i < installments && total > 0; i++) {
    const target = ref("payables", id + "-parcela-" + (i + 1));
    const [year, month, day] = order.dueDate.split("-").map(Number);
    const due = new Date(Date.UTC(year, month - 1 + i, 1));
    due.setUTCDate(Math.min(day, new Date(Date.UTC(due.getUTCFullYear(), due.getUTCMonth() + 1, 0)).getUTCDate()));
    await runTransaction(db!, async tx => {
      if ((await tx.get(target)).exists()) return;
      tx.set(target, {purchaseId: "", orderId: id, sourceId: order.initialExternalIds?.length ? "bundle" : "labor",
      componentType: order.initialExternalIds?.length ? "os_lote" : "mao_de_obra", supplierName: order.executorName || order.location,
      responsible: order.executorName || order.location, component: order.billComponent,
      amount: Math.floor(total / installments) + (i < total % installments ? 1 : 0),
      installment: i + 1, installments, dueDate: due.toISOString().slice(0, 10),
      paymentMethod: order.paymentMethod, paid: false, ...created()});
    });
  }
  await runTransaction(db!, async tx => {
    const marker = ref("orderBilling", id);
    if (!(await tx.get(marker)).exists()) tx.set(marker, {orderId: id, ...created()});
  });
}
export async function ensureOrderWarranty(warranty: {orderId?: string; type?: string; id: string}): Promise<string> {
  if (!warranty.orderId || !['instalacao','servico'].includes(warranty.type || '')) throw Error("Garantia da OS inválida.");
  const orderId = warranty.orderId;
  const orderSnapshot = await getDocFromServer(ref("orders", orderId));
  const order = orderSnapshot.data();
  const endDate = warranty.type === "instalacao" ? order?.partWarranty : order?.laborWarranty;
  if (!order || !endDate || order.deleted || order.cancelled) throw Error("Garantia da OS não encontrada.");
  const existing = (await list("warranties", [where("orderId", "==", orderId)]))
    .find(w => w.type === warranty.type && !w.deleted && !w.cancelled);
  if (existing) return existing.id;
  const target = ref("warranties", warranty.id);
  await runTransaction(db!, async tx => {
    if ((await tx.get(target)).exists()) return;
    tx.set(target, {assetId: order.assetId, orderId: orderId,
      issuer: order.executorName || order.location || "Garagem", type: warranty.type,
      date: order.date, endDate,
      coverage: (warranty.type === "instalacao" ? "Peças" : "Mão de obra") +
        " da OS " + (order.sequence ? String(order.sequence).padStart(4, "0") : orderId.slice(0, 7)),
      ...created()});
  });
  return target.id;
}
export async function reconcileOrderWarranties() {
  if (!['admin','gerente'].includes(role)) return;
  const [orders, warranties] = await Promise.all([list("orders"), list("warranties")]);
  const covered = new Set(warranties.filter(w => !w.deleted && !w.cancelled).map(w => `${w.orderId}:${w.type}`));
  for (const order of orders) {
    if (order.deleted || order.cancelled) continue;
    for (const [field, type, suffix] of [
      ["partWarranty", "instalacao", "pecas"],
      ["laborWarranty", "servico", "mao-de-obra"],
    ]) {
      if (!order[field] || covered.has(`${order.id}:${type}`)) continue;
      try {
        await ensureOrderWarranty({orderId: order.id, type, id: `osw-${order.id}-${suffix}`});
        covered.add(`${order.id}:${type}`);
      } catch (error) {
        console.warn("Não foi possível registrar a garantia da OS", order.id, error);
      }
    }
  }
}
export async function reconcilePendingOrderBills() {
  if (!['admin','gerente'].includes(role)) return;
  for (const order of await list("orders", [where("billComponent", ">", "")]))
    if (!order.editPending) await postPendingOrderBills(order.id);
}
export async function archiveOrder(id: string, reason: string) {
  if (role !== "admin" || !reason.trim()) throw Error("Informe o motivo da exclusão.");
  await runTransaction(db!, async tx => {
    const target = ref("orders", id), snapshot = await tx.get(target);
    const order = snapshot.data();
    if (!order || order.deleted) throw Error("OS indisponível.");
    if (order.status !== "cancelada") throw Error("Cancele a OS antes de excluir. Ordens com movimentações devem manter seu histórico.");
    tx.update(target, {deleted: true, ...updated()});
    tx.set(ref("deletionLogs", id), {orderId:id, sequence:order.sequence || 0, reason:reason.trim(), actor:email, ...created()});
  });
}

export type AuditForm = { name: string; date: string; reason: string; supplier: string; amountPaid: number };
const auditData = (kind: string, action: string, id: string, form: AuditForm) => ({
  kind, action, targetId: id, name: form.name.trim(), eventDate: form.date,
  reason: form.reason.trim(), supplier: form.supplier.trim(), amountPaid: form.amountPaid,
  actor: email, ...created(),
});
export async function changeRecord(kind: "orders" | "purchases", id: string, action: "excluir" | "cancelar", form: AuditForm) {
  if (role !== "admin") throw Error("Apenas o administrador pode confirmar esta ação.");
  if (!form.name.trim() || !form.reason.trim() || !form.supplier.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(form.date) || form.amountPaid < 0)
    throw Error("Preencha responsável, data, motivo, fornecedor ou oficina e valor pago.");
  const bills = (await list("payables")).filter(b => (kind === "orders" ? b.orderId : b.purchaseId) === id);
  const payments = (await list("payments")).filter(p => (kind === "orders" ? p.orderId : p.purchaseId) === id);
  const activeStockMoves = kind === "orders"
    ? (await list("movements", [where("orderId", "==", id)]))
        .filter(m => m.kind === "consumo" && m.qty > (m.reversed || 0))
    : [];
  const paid = bills.filter(b => b.paid).reduce((sum,b) => sum+b.amount,0) + payments.reduce((sum,p) => sum+p.amount-(p.refunded||0),0);
  if (paid !== form.amountPaid) throw Error("O valor pago deve corresponder aos pagamentos registrados: " + (paid/100).toFixed(2).replace('.',',') + ".");
  const target = ref(kind,id), log = doc(base("deletionLogs"));
  const estorno = doc(base("refundRequests"));
  await runTransaction(db!, async tx => {
    const original = (await tx.get(target)).data();
    if (!original || original.deleted || original.cancelled) throw Error("Registro já encerrado.");
    if (kind === "purchases" && original.received > 0) throw Error("Devolva as peças recebidas antes de excluir ou cancelar a compra.");
    if (kind === "orders" && (activeStockMoves.length || original.materials || original.reservedUnits))
      throw Error("Reverta as peças e reservas da OS antes de excluir ou cancelar.");
    if (action === "excluir" && paid > 0) throw Error("Há valor pago. Use Cancelar para registrar o estorno.");
    tx.update(target, { [action === "excluir" ? "deleted" : "cancelled"]: true, lastAuditId: log.id, ...updated() });
    for (const bill of bills) {
      if (action === "excluir") tx.delete(ref("payables",bill.id));
      else tx.update(ref("payables",bill.id), {cancelled:true,...updated()});
    }
    tx.set(log,auditData(kind,action,id,form));
    if (action === "cancelar" && paid > 0) tx.set(estorno,{...auditData(kind,"estorno",id,form),status:"pendente"});
  });
}
export async function settleRefund(id: string) {
  if (role !== "admin") throw Error("Apenas o administrador pode confirmar o estorno.");
  await runTransaction(db!, async tx => {
    const target = ref("refundRequests",id), entry = (await tx.get(target)).data();
    if (!entry || entry.status !== "pendente") throw Error("Estorno indisponível.");
    tx.update(target,{status:"concluido",...updated()});
    tx.set(doc(base("deletionLogs")), auditData(entry.kind,"estorno_concluido",entry.targetId,{
      name:entry.name,date:entry.eventDate,reason:entry.reason,supplier:entry.supplier,amountPaid:entry.amountPaid,
    }));
  });
}
const resetCollections = ["assets","parts","suppliers","purchases","lots","movements","orders","plans","warranties","payments","externalItems","reservations","inventoryControls","warrantyClaims","refunds","payables","refundRequests","orderBilling"];
const resetIterations = 210000;
async function resetHash(password: string, salt: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bytes = Uint8Array.from(salt.match(/.{2}/g)!.map(part => parseInt(part, 16)));
  const hash = await crypto.subtle.deriveBits({name:"PBKDF2",salt:bytes,iterations:resetIterations,hash:"SHA-256"},key,256);
  return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2,"0")).join("");
}
async function confirmAccountPassword(password: string) {
  const user = auth?.currentUser;
  if (!user?.email) throw Error("Entre novamente na conta de administrador.");
  await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email,password));
}
export async function resetPasswordConfigured() {
  if (role !== "admin") return false;
  return (await getDocFromServer(ref("settings","resetSecurity"))).exists();
}
export async function changeResetPassword(oldPassword: string, newPassword: string) {
  if (role !== "admin") throw Error("Apenas o administrador pode alterar esta senha.");
  if (newPassword.length < 6) throw Error("Use pelo menos 6 caracteres para a senha de exclusão geral.");
  const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,"0")).join("");
  const hash = await resetHash(newPassword,salt);
  await runTransaction(db!, async tx => {
    const target = ref("settings","resetSecurity"), current = (await tx.get(target)).data();
    if (current && (!oldPassword || await resetHash(oldPassword,current.salt) !== current.hash))
      throw Error("A senha atual de exclusão geral está incorreta.");
    const log = doc(base("deletionLogs"));
    tx.set(log,auditData("seguranca",current ? "senha_reset_alterada" : "senha_reset_criada","resetSecurity",{
      name:email,date:today(),reason:"Alteração da senha de exclusão geral",supplier:"Sistema",amountPaid:0,
    }));
    if (current) tx.update(target,{salt,hash,lastAuditId:log.id,...updated()});
    else tx.set(target,{salt,hash,iterations:resetIterations,lastAuditId:log.id,...created()});
  });
}
export async function resetOperations(name: string, reason: string, accountPassword: string, resetPassword: string) {
  if (role !== "admin" || !name.trim() || !reason.trim() || !accountPassword || !resetPassword) throw Error("Preencha nome, motivo e as duas senhas.");
  const secret = (await getDocFromServer(ref("settings","resetSecurity"))).data();
  if (!secret) throw Error("Crie a senha de exclusão geral em Configurações antes do reset.");
  if (await resetHash(resetPassword,secret.salt) !== secret.hash) throw Error("Senha de exclusão geral incorreta.");
  await confirmAccountPassword(accountPassword);
  const log = doc(base("deletionLogs"));
  await setDoc(log,{kind:"geral",action:"reset_iniciado",targetId:"geral",name:name.trim(),eventDate:new Date().toISOString().slice(0,10),reason:reason.trim(),supplier:"geral",amountPaid:0,actor:email,...created()});
  for (const collectionName of resetCollections) {
    const items = await list(collectionName);
    for (let i=0;i<items.length;i+=300) {
      const batch = writeBatch(db!);
      for (const item of items.slice(i,i+300)) batch.delete(ref(collectionName,item.id));
      await batch.commit();
    }
  }
  if ((await getDocFromServer(ref("counters","orders"))).exists())
    await deleteDoc(ref("counters","orders"));
  await updateDoc(log,{action:"reset_concluido",...updated()});
}

export async function mechanics() {
  return list("members", [where("role", "==", "mecanico"), where("active", "==", true)]);
}
