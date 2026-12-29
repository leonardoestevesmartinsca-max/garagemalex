// Execute dentro de "firebase emulators:exec --only firestore --project demo-garagem".
import test, { after } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { initializeApp, deleteApp } from "firebase/app";
import {
  collection,
  connectFirestoreEmulator,
  doc,
  getDocFromServer,
  getDocsFromServer,
  getFirestore,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";

const address = process.env.FIRESTORE_EMULATOR_HOST;
if (!address)
  throw Error("Defina FIRESTORE_EMULATOR_HOST para o emulador de testes.");
const [host, port] = address.split(":");
const projectId = "demo-garagem";
const org = "test-" + randomUUID();
const apps = [];
after(async () => {
  await Promise.all(apps.map(deleteApp));
});

test("Senha de reset exige admin e histórico na mesma gravação", async () => {
  await provision("adm", "admin");
  const admin = client("adm");
  const buyer = client("buyer");
  const secret = f(admin, "settings", "resetSecurity");
  const log = f(admin, "deletionLogs", "senha-inicial");
  const value = {
    salt: "a".repeat(32),
    hash: "b".repeat(64),
    iterations: 210000,
    lastAuditId: "senha-inicial",
    ...create("adm"),
  };
  await denied(setDoc(secret, value));
  const batch = writeBatch(admin);
  batch.set(log, {
    kind: "seguranca", action: "senha_reset_criada", targetId: "resetSecurity",
    name: "adm@teste.local", eventDate: "2026-12-28", reason: "Configuração inicial",
    supplier: "Sistema", amountPaid: 0, actor: "adm@teste.local", ...create("adm"),
  });
  batch.set(secret, value);
  await batch.commit();
  await denied(getDocFromServer(f(buyer, "settings", "resetSecurity")));
  await denied(updateDoc(secret, {hash: "c".repeat(64), ...update("adm")}));
  const changeLog = f(admin, "deletionLogs", "senha-trocada");
  const change = writeBatch(admin);
  change.set(changeLog, {
    kind: "seguranca", action: "senha_reset_alterada", targetId: "resetSecurity",
    name: "adm@teste.local", eventDate: "2026-12-28", reason: "Troca da senha",
    supplier: "Sistema", amountPaid: 0, actor: "adm@teste.local", ...create("adm"),
  });
  change.update(secret, {salt: "d".repeat(32), hash: "c".repeat(64), lastAuditId: "senha-trocada", ...update("adm")});
  await change.commit();
});
function client(uid, verified = true) {
  const app = initializeApp(
    { projectId, apiKey: "demo", appId: "demo" },
    randomUUID(),
  );
  apps.push(app);
  const db = getFirestore(app);
  connectFirestoreEmulator(
    db,
    host,
    Number(port),
    uid
      ? {
          mockUserToken: { sub: uid, email: uid + "@teste.local", email_verified: verified },
        }
      : {},
  );
  return db;
}
const f = (db, c, id) => doc(db, "organizations", org, c, id);
const update = (uid) => ({ updatedBy: uid, updatedAt: serverTimestamp() });
const create = (uid) => ({
  createdBy: uid,
  createdAt: serverTimestamp(),
  ...update(uid),
});
const denied = (promise) =>
  assert.rejects(promise, { code: "permission-denied" });
async function provision(uid, role, active = true) {
  const url =
    "http://" +
    address +
    "/v1/projects/" +
    projectId +
    "/databases/(default)/documents/organizations/" +
    org +
    "/members/" +
    uid;
  const result = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: "Bearer owner",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fields: { role: { stringValue: role }, active: { booleanValue: active } },
    }),
  });
  assert.equal(result.ok, true, await result.text());
}
const purchase = {
  partId: "FILTRO",
  supplierId: "oficina",
  brand: "Marca",
  qty: 10,
  received: 0,
  unitCost: 8000,
  date: "2026-03-10",
  invoice: "001",
  warranty: "2027-03-10",
  lastMove: "",
};
const order = {
  assetId: "ABC1D23",
  type: "preventiva",
  status: "aberta",
  date: "2026-03-11",
  executor: "mec@teste.local",
  location: "Garagem",
  description: "Troca do filtro",
  labor: 16000,
  materials: 0,
  lastMove: "",
  completedDate: "",
};
function receipt(db, mid, qty, purchaseId = "pedido") {
  const p = f(db, "purchases", purchaseId);
  return runTransaction(db, async (tx) => {
    const total = (await tx.get(p)).get("received") + qty;
    tx.update(p, { received: total, lastMove: mid, ...update("buyer") });
    tx.set(f(db, "lots", mid), {
      purchaseId,
      partId: "FILTRO",
      received: qty,
      balance: qty,
      unitCost: 8000,
      lastMove: mid,
      date: "2026-03-11",
      ...create("buyer"),
    });
    tx.set(f(db, "movements", mid), {
      kind: "entrada",
      lotId: mid,
      purchaseId,
      orderId: "",
      qty,
      date: "2026-03-11",
      ...create("buyer"),
    });
  });
}
function consume(db, lotId, qty, mid) {
  return runTransaction(db, async (tx) => {
    const lot = f(db, "lots", lotId),
      os = f(db, "orders", "os");
    const [stock, job] = await Promise.all([tx.get(lot), tx.get(os)]);
    tx.update(lot, {
      balance: stock.get("balance") - qty,
      lastMove: mid,
      ...update("mec"),
    });
    tx.update(os, {
      materials: job.get("materials") + qty * 8000,
      lastMove: mid,
      ...update("mec"),
    });
    tx.set(f(db, "movements", mid), {
      kind: "consumo",
      lotId,
      purchaseId: "pedido",
      orderId: "os",
      qty,
      date: "2026-03-12",
      ...create("mec"),
    });
  });
}
function reverseMovement(db, uid, sourceId, qty, id) {
  return runTransaction(db, async (tx) => {
    const source = f(db, "movements", sourceId),
      origin = (await tx.get(source)).data();
    const inbound = origin.kind === "entrada",
      lotRef = f(db, "lots", origin.lotId);
    const relatedRef = inbound
      ? f(db, "purchases", origin.purchaseId)
      : f(db, "orders", origin.orderId);
    const [lot, related] = await Promise.all([
      tx.get(lotRef),
      tx.get(relatedRef),
    ]);
    tx.update(lotRef, {
      balance: lot.get("balance") + (inbound ? -qty : qty),
      lastMove: id,
      ...update(uid),
    });
    tx.update(
      relatedRef,
      inbound
        ? {
            received: related.get("received") - qty,
            lastMove: id,
            ...update(uid),
          }
        : {
            materials: related.get("materials") - lot.get("unitCost") * qty,
            lastMove: id,
            ...update(uid),
          },
    );
    tx.update(source, {
      reversed: (origin.reversed ?? 0) + qty,
      lastReversal: id,
      ...update(uid),
    });
    tx.set(f(db, "movements", id), {
      kind: inbound ? "devolucao_fornecedor" : "devolucao_estoque",
      lotId: origin.lotId,
      purchaseId: origin.purchaseId,
      orderId: origin.orderId,
      qty,
      date: "2026-03-15",
      sourceId,
      reason: "Peça utilizável devolvida",
      ...create(uid),
    });
  });
}
test("Papéis por empresa, recebimento parcelado, concorrência e custo histórico", async (t) => {
  const admin = client("adm"),
    buyer = client("buyer"),
    mec = client("mec"),
    manager = client("gerente");
  const outsider = client("externo"),
    guest = client(),
    finance = client("fin"),
    inactive = client("off");
  await Promise.all([
    provision("adm", "admin"),
    provision("buyer", "comprador"),
    provision("mec", "mecanico"),
    provision("gerente", "gerente"),
    provision("fin", "financeiro"),
    provision("off", "admin", false),
  ]);
  await t.test(
    "Membro ativo entra, demais acessos e promoção de perfil são recusados",
    async () => {
      assert.equal(
        (await getDocFromServer(f(admin, "members", "adm"))).get("active"),
        true,
      );
      assert.equal((await getDocFromServer(f(outsider, "members", "externo"))).exists(), false);
      assert.equal((await getDocFromServer(f(inactive, "members", "off"))).get("active"), false);
      await denied(getDocFromServer(f(outsider, "members", "adm")));
      await denied(getDocFromServer(f(guest, "members", "adm")));
      await denied(getDocsFromServer(collection(inactive, "organizations", org, "members")));
      for (const db of [outsider, guest, inactive]) {
        await denied(
          getDocsFromServer(collection(db, "organizations", org, "assets")),
        );
      }
      await denied(
        getDocsFromServer(
          collection(admin, "organizations", "outra", "assets"),
        ),
      );
      await denied(updateDoc(f(mec, "members", "mec"), { role: "admin" }));
      await denied(
        setDoc(f(admin, "members", "novo"), { role: "admin", active: true }),
      );
    },
  );
  await t.test("Convite exige e-mail verificado, destinatário e papel exatos", async () => {
    const uid = "convidado", email = uid + "@teste.local";
    const user = client(uid), profile = f(user, "members", uid);
    const invite = f(admin, "invites", email);
    const data = {email, role:"gerente", active:true, ...create(uid)};
    await denied(setDoc(profile, data));
    await denied(setDoc(f(user, "invites", email), data));
    await setDoc(invite, {...data, active:false, ...create("adm")});
    await denied(setDoc(profile, data));
    await updateDoc(invite, {active:true, ...update("adm")});
    assert.equal((await getDocFromServer(f(user, "invites", email))).get("role"), "gerente");
    await denied(getDocFromServer(f(user, "invites", "outro@teste.local")));
    await denied(getDocFromServer(f(client(uid, false), "invites", email)));
    await denied(getDocsFromServer(collection(user, "organizations", org, "invites")));
    await denied(setDoc(f(client(uid, false), "members", uid), data));
    await denied(setDoc(f(outsider, "members", "externo"), {...data,...create("externo")}));
    await denied(setDoc(profile, {...data,role:"admin"}));
    await setDoc(profile,data);
    assert.equal((await getDocFromServer(profile)).get("role"),"gerente");
    await denied(updateDoc(profile,{role:"admin",...update(uid)}));
  });
  await t.test(
    "Cadastros usam tipos, chaves imutáveis e valores monetários inteiros",
    async () => {
      const asset = {
        plate: "ABC1D23",
        type: "caminhao",
        model: "Modelo",
        fleet: "01",
        km: 100000,
        date: "2026-03-10",
        status: "ativo",
      };
      await setDoc(f(manager, "assets", asset.plate), {
        ...asset,
        ...create("gerente"),
      });
      await denied(
        updateDoc(f(mec, "assets", asset.plate), { km: 99, ...update("mec") }),
      );
      await setDoc(f(buyer, "parts", "FILTRO"), {
        name: "Filtro de óleo",
        sku: "FILTRO",
        unit: "un",
        minimum: 2,
        brand: "",
        ...create("buyer"),
      });
      await setDoc(f(buyer, "suppliers", "oficina"), {
        name: "Oficina",
        contact: "",
        taxId: "",
        city: "",
        ...create("buyer"),
      });
      await denied(
        setDoc(f(buyer, "purchases", "invalida"), {
          ...purchase,
          unitCost: -1,
          ...create("buyer"),
        }),
      );
      await denied(
        setDoc(f(buyer, "purchases", "invalida"), {
          ...purchase,
          partId: "inexistente",
          ...create("buyer"),
        }),
      );
      await denied(
        setDoc(f(buyer, "purchases", "invalida"), {
          ...purchase,
          ...create("adm"),
        }),
      );
      await setDoc(f(buyer, "purchases", "pedido"), {
        ...purchase,
        ...create("buyer"),
      });
      await denied(getDocFromServer(f(mec, "purchases", "pedido")));
      await denied(
        setDoc(f(finance, "orders", "nova"), { ...order, ...create("fin") }),
      );
      await setDoc(f(manager, "orders", "os"), {
        ...order,
        ...create("gerente"),
      });
      await setDoc(f(manager, "orders", "privada"), {
        ...order,
        executor: "outro@teste.local",
        ...create("gerente"),
      });
      await denied(getDocFromServer(f(mec, "orders", "privada")));
      await denied(
        getDocsFromServer(collection(mec, "organizations", org, "orders")),
      );
      const assigned = query(
        collection(mec, "organizations", org, "orders"),
        where("executor", "==", "mec@teste.local"),
      );
      assert.equal((await getDocsFromServer(assigned)).size, 1);
    },
  );
  await t.test(
    "Duas entregas preservadas, sem ajuste isolado, excesso ou reaplicação",
    async () => {
      await denied(
        updateDoc(f(buyer, "purchases", "pedido"), {
          received: 6,
          lastMove: "incompleto",
          ...update("buyer"),
        }),
      );
      await receipt(buyer, "entrega1", 6);
      await receipt(buyer, "entrega2", 4);
      await denied(receipt(buyer, "excesso", 1));
      await denied(receipt(buyer, "entrega1", 6));
      assert.equal(
        (await getDocFromServer(f(buyer, "purchases", "pedido"))).get(
          "received",
        ),
        10,
      );
      assert.equal(
        (await getDocFromServer(f(buyer, "lots", "entrega2"))).get("balance"),
        4,
      );
    },
  );
  await t.test(
    "Baixa concorrente aplica custo e quantidade uma vez e preserva o saldo",
    async () => {
      const result = await Promise.allSettled([
        consume(mec, "entrega1", 6, "uso1"),
        consume(mec, "entrega1", 6, "uso2"),
      ]);
      assert.equal(result.filter((r) => r.status === "fulfilled").length, 1);
      assert.equal(
        (await getDocFromServer(f(mec, "lots", "entrega1"))).get("balance"),
        0,
      );
      assert.equal(
        (await getDocFromServer(f(mec, "orders", "os"))).get("materials"),
        48000,
      );
      const batch = writeBatch(mec);
      batch.update(f(mec, "lots", "entrega2"), {
        balance: 3,
        lastMove: "sem-os",
        ...update("mec"),
      });
      batch.set(f(mec, "movements", "sem-os"), {
        kind: "consumo",
        lotId: "entrega2",
        purchaseId: "pedido",
        orderId: "os",
        qty: 1,
        date: "2026-03-15",
        ...create("mec"),
      });
      await denied(batch.commit());
    },
  );
  await t.test(
    "Devoluções exigem autorização, saldo disponível e vínculo íntegro",
    async () => {
      const origin = (await getDocFromServer(f(admin, "lots", "entrega1"))).get(
        "lastMove",
      );
      await denied(reverseMovement(mec, "mec", origin, 2, "sem-autorizacao"));
      await reverseMovement(manager, "gerente", origin, 2, "volta1");
      assert.equal(
        (await getDocFromServer(f(admin, "lots", "entrega1"))).get("balance"),
        2,
      );
      assert.equal(
        (await getDocFromServer(f(admin, "orders", "os"))).get("materials"),
        32000,
      );
      await denied(
        reverseMovement(manager, "gerente", origin, 5, "excede-uso"),
      );
      await denied(
        reverseMovement(buyer, "buyer", "entrega1", 3, "excede-disponivel"),
      );
      await reverseMovement(
        buyer,
        "buyer",
        "entrega1",
        2,
        "retorno-fornecedor",
      );
      assert.equal(
        (await getDocFromServer(f(admin, "lots", "entrega1"))).get("balance"),
        0,
      );
      assert.equal(
        (await getDocFromServer(f(admin, "purchases", "pedido"))).get(
          "received",
        ),
        8,
      );
      assert.equal(
        (await getDocFromServer(f(manager, "movements", origin))).get(
          "reversed",
        ),
        2,
      );
      const stockMovement = f(manager, "movements", "volta1");
      await denied(
        updateDoc(stockMovement, {
          reason: "Outro motivo",
          ...update("gerente"),
        }),
      );
      await updateDoc(f(mec, "orders", "os"), {
        completedDate: "2026-03-15",
        status: "concluida",
        ...update("mec"),
      });
      await denied(consume(mec, "entrega2", 1, "uso3"));
      await denied(reverseMovement(manager, "gerente", origin, 1, "fechada"));
      await denied(
        updateDoc(f(admin, "orders", "os"), { labor: 0, ...update("adm") }),
      );
      assert.equal(
        (await getDocFromServer(f(admin, "lots", "entrega2"))).get("balance"),
        4,
      );
    },
  );
  await t.test(
    "Peça fornecida pela oficina entra no custo direto sem movimentar estoque",
    async () => {
      const os = f(manager, "orders", "privada"),
        item = f(manager, "externalItems", "oficina1");
      const direct = {
        orderId: "privada",
        name: "Correia",
        brand: "Fabricante",
        qty: 2,
        unitCost: 7500,
        date: "2026-03-14",
        ...create("gerente"),
      };
      await denied(setDoc(item, direct));
      await denied(
        updateDoc(os, {
          directCost: 15000,
          lastExternalId: "oficina1",
          ...update("gerente"),
        }),
      );
      const batch = writeBatch(manager);
      batch.set(item, direct);
      batch.update(os, {
        directCost: 15000,
        lastExternalId: "oficina1",
        ...update("gerente"),
      });
      await batch.commit();
      assert.equal((await getDocFromServer(os)).get("directCost"), 15000);
      await denied(getDocFromServer(f(mec, "externalItems", "oficina1")));
      await denied(updateDoc(item, { qty: 1, ...update("gerente") }));
    },
  );
  await t.test(
    "Conclusão com troca de óleo atualiza o plano uma vez na mesma transação",
    async () => {
      const initial = {
        assetId: "ABC1D23",
        type: "troca_oleo",
        date: "2026-03-01",
        km: 90000,
        days: 180,
        intervalKm: 10000,
        ...create("gerente"),
      };
      const plan = f(manager, "plans", "oleo"),
        os = f(manager, "orders", "oleoMar");
      await setDoc(plan, initial);
      await setDoc(os, { ...order, type: "troca_oleo", ...create("gerente") });
      const closed = {
        status: "concluida",
        completedDate: "2026-03-15",
        planId: "oleo",
        ...update("gerente"),
      };
      const progress = {
        date: "2026-03-15",
        km: 100000,
        lastOrderId: "oleoMar",
        ...update("gerente"),
      };
      await denied(updateDoc(os, closed));
      await denied(updateDoc(plan, progress));
      const invalid = writeBatch(manager);
      invalid.update(os, closed);
      invalid.update(plan, { ...progress, km: 89000 });
      await denied(invalid.commit());
      const batch = writeBatch(manager);
      batch.update(os, closed);
      batch.update(plan, progress);
      await batch.commit();
      const saved = (await getDocFromServer(plan)).data();
      assert.equal(saved.km + saved.intervalKm, 110000);
      await denied(updateDoc(plan, { ...progress, km: 101000 }));
    },
  );
  await t.test(
    "Pedido com linhas descontadas preserva frete, desconto e referência",
    async () => {
      const line = {
        ...purchase,
        supplierName: "Oficina",
        orderRef: "PED-08",
        discount: 1500,
        freight: 2100,
        ...create("buyer"),
      };
      await setDoc(f(buyer, "purchases", "linha1"), line);
      await setDoc(f(buyer, "purchases", "linha2"), { ...line, qty: 5 });
      const doc1 = (
        await getDocFromServer(f(buyer, "purchases", "linha1"))
      ).data();
      assert.equal(
        doc1.qty * doc1.unitCost - doc1.discount + doc1.freight,
        80600,
      );
      await denied(
        setDoc(f(buyer, "purchases", "errada"), {
          ...line,
          supplierName: "Nome diferente",
        }),
      );
      await denied(
        setDoc(f(buyer, "purchases", "errada"), { ...line, discount: 80001 }),
      );
      await denied(
        setDoc(f(buyer, "purchases", "errada"), { ...line, freight: -1 }),
      );
      await denied(
        updateDoc(f(buyer, "purchases", "linha1"), {
          freight: 1,
          ...update("buyer"),
        }),
      );
    },
  );
  await t.test(
    "Agenda, execução e cancelamento da OS seguem transições supervisionadas",
    async () => {
      const id = "programada",
        os = f(manager, "orders", id),
        stamp = update("gerente");
      const fields = {
        ...order,
        status: "agendada",
        scheduledDate: "2026-03-15",
        priority: "alta",
        mode: "externa",
        ...create("gerente"),
      };
      await denied(setDoc(os, { ...fields, scheduledDate: "" }));
      await setDoc(os, fields);
      await denied(
        updateDoc(f(mec, "orders", id), {
          status: "cancelada",
          ...update("mec"),
        }),
      );
      await updateDoc(f(mec, "orders", id), {
        status: "em_execucao",
        ...update("mec"),
      });
      await denied(updateDoc(os, { status: "agendada", ...stamp }));
      await updateDoc(os, {
        status: "concluida",
        completedDate: "2026-03-15",
        ...stamp,
      });
      await denied(updateDoc(os, { status: "em_execucao", ...stamp }));
      const cancel = f(manager, "orders", "cancelavel");
      await setDoc(cancel, fields);
      await updateDoc(cancel, { status: "cancelada", ...stamp });
      await denied(updateDoc(cancel, { status: "aberta", ...stamp }));
      await denied(
        updateDoc(f(manager, "orders", "privada"), {
          status: "cancelada",
          ...stamp,
        }),
      );
    },
  );
  await t.test(
    "Cadastro ampliado mantém rastreabilidade após a mudança do nome do fornecedor",
    async () => {
      await updateDoc(f(buyer, "suppliers", "oficina"), {
        name: "Oficina renomeada",
        address: "Rua 1",
        categories: "ambos",
        notes: "",
        ...update("buyer"),
      });
      assert.equal(
        (await getDocFromServer(f(buyer, "purchases", "linha1"))).get(
          "supplierName",
        ),
        "Oficina",
      );
      await denied(
        updateDoc(f(buyer, "purchases", "linha1"), {
          supplierName: "Oficina renomeada",
          ...update("buyer"),
        }),
      );
      await updateDoc(f(manager, "assets", "ABC1D23"), {
        year: 2024,
        chassis: "XYZ",
        notes: "",
        entryDate: "2024-02-29",
        ...update("gerente"),
      });
      await denied(
        updateDoc(f(manager, "assets", "ABC1D23"), {
          entryDate: "2025-02-29",
          ...update("gerente"),
        }),
      );
      await denied(
        updateDoc(f(manager, "assets", "ABC1D23"), {
          year: 2101,
          ...update("gerente"),
        }),
      );
      await updateDoc(f(buyer, "parts", "FILTRO"), {
        category: "Motor",
        manufacturerCode: "MX-1",
        compatibility: "Modelo",
        description: "Filtro",
        ...update("buyer"),
      });
    },
  );
  await t.test("OS com peça da oficina lança conta única detalhada", async () => {
    const os = f(manager, "orders", "os-com-peca");
    const part = f(manager, "externalItems", "peca-os-inicial");
    const bill = f(manager, "payables", "conta-os-inicial");
    const batch = writeBatch(manager);
    batch.set(os, {
      ...order, executor: "", executorName: "Oficina Modelo", mode: "externa",
      directCost: 9000, lastExternalId: "peca-os-inicial", laborBilled: true,
      paymentMethod: "pix", dueDate: "2026-04-10", installments: 1,
      ...create("gerente"),
    });
    batch.set(part, {
      orderId: "os-com-peca", name: "Filtro", brand: "", qty: 1,
      unitCost: 9000, date: order.date, supplierName: "Oficina Modelo",
      installments: 1, paymentMethod: "pix", dueDate: "2026-04-10",
      billingPosted: true, ...create("gerente"),
    });
    batch.set(bill, {
      purchaseId: "", orderId: "os-com-peca", sourceId: "peca-os-inicial",
      componentType: "os_completa", supplierName: "Oficina Modelo",
      responsible: "Oficina Modelo", component: "Mão de obra: R$ 160,00 · Filtro: R$ 90,00",
      amount: 25000, installment: 1, installments: 1,
      dueDate: "2026-04-10", paymentMethod: "pix", paid: false,
      ...create("gerente"),
    });
    await batch.commit();
    assert.equal((await getDocFromServer(bill)).get("amount"), 25000);
    await updateDoc(f(finance, "payables", "conta-os-inicial"), {paid: true, ...update("fin")});
  });
  await t.test("OS aceita várias peças de estoque e oficina em uma cobrança", async () => {
    await setDoc(f(buyer, "purchases", "pedido-extra"), {...purchase, qty: 2, received: 0, ...create("buyer")});
    await receipt(buyer, "lote-extra", 2, "pedido-extra");
    const os = f(manager, "orders", "os-multiplas");
    const batch = writeBatch(manager);
    batch.set(os, {...order, executor: "", executorName: "Oficina Modelo", mode: "externa",
      materials: 16000, lastMove: "multi-stock-2", initialMoveIds: ["multi-stock-1","multi-stock-2"],
      directCost: 0, lastExternalId: "", initialExternalIds: ["multi-office-1","multi-office-2"],
      initialOfficeLines: [{id:"multi-office-1",name:"Filtro",qty:1,unitCost:9000},{id:"multi-office-2",name:"Válvula",qty:1,unitCost:4000}],
      laborBilled: true, billTotal: 29000, billComponent: "Mão de obra e duas peças", paymentMethod: "pix", dueDate: "2026-04-10", installments: 12, ...create("gerente")});
    for (const [lotId, purchaseId, mid, balance] of [["entrega2","pedido","multi-stock-1",3],["lote-extra","pedido-extra","multi-stock-2",1]]) {
      batch.update(f(manager, "lots", lotId), {balance, lastMove: mid, ...update("gerente")});
      batch.set(f(manager, "movements", mid), {kind: "consumo", lotId, purchaseId, orderId: "os-multiplas", qty: 1, date: order.date, ...create("gerente")});
    }
    await batch.commit();
    for (const [id, name, unitCost] of [["multi-office-1","Filtro",9000],["multi-office-2","Válvula",4000]]) {
      await runTransaction(manager, async tx => {
        const current = (await tx.get(os)).data();
        tx.update(os, {directCost: current.directCost + unitCost, lastExternalId: id, ...update("gerente")});
        tx.set(f(manager, "externalItems", id), {orderId: "os-multiplas", name, brand: "", qty: 1, unitCost,
          date: order.date, supplierName: "Oficina Modelo", installments: 12,
          paymentMethod: "pix", dueDate: "2026-04-10", billingPosted: true, ...create("gerente")});
      });
    }
    assert.equal((await getDocFromServer(os)).get("materials"), 16000);
    for (let i = 1; i <= 12; i++) {
      await setDoc(f(manager, "payables", "conta-os-multiplas-" + i), {purchaseId: "", orderId: "os-multiplas", sourceId: "bundle",
        componentType: "os_lote", supplierName: "Oficina Modelo", responsible: "Oficina Modelo",
        component: "Mão de obra 160; Filtro 90; Válvula 40", amount: Math.floor(29000 / 12) + (i <= 29000 % 12 ? 1 : 0),
        installment: i, installments: 12, dueDate: "2026-04-10", paymentMethod: "pix", paid: false, ...create("gerente")});
    }
    await setDoc(f(manager, "orderBilling", "os-multiplas"), {orderId: "os-multiplas", ...create("gerente")});
    const additional = writeBatch(manager);
    additional.update(os, {directCost: 15000, lastExternalId: "multi-office-later", ...update("gerente")});
    additional.set(f(manager, "externalItems", "multi-office-later"), {orderId: "os-multiplas", name: "Parafuso",
      brand: "", qty: 1, unitCost: 2000, date: order.date, supplierName: "Oficina Modelo",
      installments: 1, paymentMethod: "pix", dueDate: "2026-04-10", billingPosted: false, ...create("gerente")});
    await additional.commit();
    await updateDoc(f(finance, "payables", "conta-os-multiplas-1"), {paid: true, ...update("fin")});
  });
  await t.test("OS com dez peças conclui estoque, oficina e doze parcelas sem duplicar", async () => {
    for (let i = 1; i <= 5; i++) {
      await setDoc(f(buyer, "purchases", "pedido-dez-" + i), {...purchase, qty: 1, received: 0, ...create("buyer")});
      await receipt(buyer, "lote-dez-" + i, 1, "pedido-dez-" + i);
    }
    const os = f(manager, "orders", "os-dez-pecas");
    const stockIds = Array.from({length:5}, (_, i) => "mov-dez-" + (i + 1));
    const officeIds = Array.from({length:5}, (_, i) => "office-dez-" + (i + 1));
    await setDoc(os, {...order, executor: "", executorName: "Oficina Modelo", mode: "externa",
      materials: 0, lastMove: "", directCost: 0, lastExternalId: "",
      initialMoveIds: stockIds, initialStockLines: stockIds.map((id, i) => ({id, lotId:"lote-dez-"+(i+1), qty:1})),
      initialExternalIds: officeIds, initialOfficeLines: officeIds.map((id,i) => ({id,name:"Peça "+(i+1),qty:1,unitCost:1000})),
      billTotal: 21000, billComponent: "Mão de obra 160 e cinco peças de 10", laborBilled: true,
      paymentMethod: "pix", dueDate: "2026-04-10", installments: 12, ...create("gerente")});
    for (let i = 1; i <= 5; i++) {
      const lotId = "lote-dez-" + i, moveId = "mov-dez-" + i;
      await runTransaction(manager, async tx => {
        const lotRef = f(manager, "lots", lotId);
        const [lot, current] = await Promise.all([tx.get(lotRef),tx.get(os)]);
        tx.update(lotRef,{balance:0,lastMove:moveId,...update("gerente")});
        tx.update(os,{materials:current.get("materials")+8000,lastMove:moveId,...update("gerente")});
        tx.set(f(manager,"movements",moveId),{kind:"consumo",lotId,purchaseId:"pedido-dez-"+i,
          orderId:"os-dez-pecas",qty:1,date:order.date,...create("gerente")});
      });
    }
    for (let i = 1; i <= 5; i++) {
      const id = "office-dez-" + i;
      await runTransaction(manager, async tx => {
        const current = await tx.get(os);
        tx.update(os,{directCost:current.get("directCost")+1000,lastExternalId:id,...update("gerente")});
        tx.set(f(manager,"externalItems",id),{orderId:"os-dez-pecas",name:"Peça "+i,brand:"",qty:1,
          unitCost:1000,date:order.date,supplierName:"Oficina Modelo",installments:12,
          paymentMethod:"pix",dueDate:"2026-04-10",billingPosted:true,...create("gerente")});
      });
    }
    for (let i = 1; i <= 12; i++) {
      const bill = f(manager,"payables","os-dez-pecas-parcela-"+i);
      const value = {purchaseId:"",orderId:"os-dez-pecas",sourceId:"bundle",componentType:"os_lote",
        supplierName:"Oficina Modelo",responsible:"Oficina Modelo",component:"Mão de obra 160 e cinco peças de 10",
        amount:1750,installment:i,installments:12,dueDate:"2026-04-10",paymentMethod:"pix",paid:false,...create("gerente")};
      await setDoc(bill,value);
    }
    await setDoc(f(manager,"orderBilling","os-dez-pecas"),{orderId:"os-dez-pecas",...create("gerente")});
    assert.equal((await getDocFromServer(os)).get("materials"),40000);
    assert.equal((await getDocFromServer(os)).get("directCost"),5000);
  });
  await t.test("Dez peças de uma única origem são aceitas", async () => {
    const stockIds = Array.from({length:10}, (_,i) => `estoque-dez-${i+1}`);
    for (let i = 1; i <= 10; i++) {
      await setDoc(f(buyer,"purchases",`compra-estoque-${i}`), {...purchase,qty:1,received:0,...create("buyer")});
      await receipt(buyer,`lote-estoque-${i}`,1,`compra-estoque-${i}`);
    }
    const stockOrder = f(manager,"orders","os-so-estoque-dez");
    await setDoc(stockOrder,{...order,materials:0,lastMove:"",directCost:0,lastExternalId:"",
      initialMoveIds:stockIds,initialStockLines:stockIds.map((id,i)=>({id,lotId:`lote-estoque-${i+1}`,qty:1})),
      initialExternalIds:[],initialOfficeLines:[],billTotal:16000,billComponent:"Mão de obra",
      installments:1,paymentMethod:"pix",dueDate:"2026-04-10",laborBilled:true,...create("gerente")});
    for (let i = 1; i <= 10; i++) {
      const lotId=`lote-estoque-${i}`, moveId=`estoque-dez-${i}`;
      await runTransaction(manager,async tx=>{
        const current=await tx.get(stockOrder);
        tx.update(f(manager,"lots",lotId),{balance:0,lastMove:moveId,...update("gerente")});
        tx.update(stockOrder,{materials:current.get("materials")+8000,lastMove:moveId,...update("gerente")});
        tx.set(f(manager,"movements",moveId),{kind:"consumo",lotId,purchaseId:`compra-estoque-${i}`,
          orderId:"os-so-estoque-dez",qty:1,date:order.date,...create("gerente")});
      });
    }
    assert.equal((await getDocFromServer(stockOrder)).get("materials"),80000);
    const officeIds = Array.from({length:10}, (_,i)=>`oficina-dez-${i+1}`);
    const officeOrder = f(manager,"orders","os-so-oficina-dez");
    await setDoc(officeOrder,{...order,executor:"",executorName:"Oficina Modelo",mode:"externa",
      materials:0,lastMove:"",initialMoveIds:[],initialStockLines:[],directCost:0,lastExternalId:"",
      initialExternalIds:officeIds,initialOfficeLines:officeIds.map((id,i)=>({id,name:`Peça ${i+1}`,qty:1,unitCost:1000})),
      billTotal:26000,billComponent:"Mão de obra e dez peças",installments:1,paymentMethod:"pix",
      dueDate:"2026-04-10",laborBilled:true,...create("gerente")});
    for (let i = 1; i <= 10; i++) {
      const id=`oficina-dez-${i}`;
      await runTransaction(manager,async tx=>{
        const current=await tx.get(officeOrder);
        tx.update(officeOrder,{directCost:current.get("directCost")+1000,lastExternalId:id,...update("gerente")});
        tx.set(f(manager,"externalItems",id),{orderId:"os-so-oficina-dez",name:`Peça ${i}`,brand:"",qty:1,
          unitCost:1000,date:order.date,supplierName:"Oficina Modelo",installments:1,
          paymentMethod:"pix",dueDate:"2026-04-10",billingPosted:true,...create("gerente")});
      });
    }
    await setDoc(f(manager,"payables","conta-dez-oficina"),{purchaseId:"",orderId:"os-so-oficina-dez",
      sourceId:"bundle",componentType:"os_lote",supplierName:"Oficina Modelo",responsible:"Oficina Modelo",
      component:"Mão de obra e dez peças",amount:26000,installment:1,installments:1,
      dueDate:"2026-04-10",paymentMethod:"pix",paid:false,...create("gerente")});
    assert.equal((await getDocFromServer(officeOrder)).get("directCost"),10000);
  });
  await t.test("Garantia de peça vinculada à OS pode ser registrada", async () => {
    const id="os-garantia-003";
    await setDoc(f(manager,"orders",id),{...order,partWarranty:"2027-03-11",...create("gerente")});
    const warranty=f(manager,"warranties","osw-"+id+"-pecas");
    await setDoc(warranty,{assetId:order.assetId,orderId:id,issuer:"Garagem",type:"instalacao",
      date:order.date,endDate:"2027-03-11",coverage:"Peças da OS 0003",...create("gerente")});
    assert.equal((await getDocFromServer(warranty)).get("endDate"),"2027-03-11");
  });
  await t.test("OS com execução indefinida e sem cobrança pode ser aberta", async () => {
    const os = f(manager,"orders","os-sem-valor");
    await setDoc(os,{...order,mode:"indefinido",executor:"",executorName:"A definir",location:"A definir",
      labor:0,paymentMethod:"nao_informado",dueDate:"",installments:1,
      laborBilled:false,billTotal:0,billComponent:"OS sem valores",...create("gerente")});
    assert.equal((await getDocFromServer(os)).get("labor"),0);
    assert.equal((await getDocFromServer(os)).get("mode"),"indefinido");
  });
  await t.test("Edição de OS aberta troca peça e cobrança, com trilha de correção", async () => {
    const id = "os-edicao-test", editId = id + "-v1";
    const os = f(manager,"orders",id), plan = f(manager,"orderEdits",editId);
    await setDoc(os,{...order,executor:"",executorName:"Oficina Modelo",mode:"externa",directCost:0,
      lastExternalId:"",paymentMethod:"pix",dueDate:"2026-04-10",installments:1,...create("gerente")});
    await runTransaction(manager,async tx=>{
      const original=(await tx.get(os)).data();
      const next={description:"Serviço corrigido",labor:20000,laborBilled:true,billTotal:29000,
        billComponent:"Mão de obra: R$ 200,00 · Filtro: R$ 90,00",editVersion:1,lastEditId:editId,
        editPending:true};
      tx.set(plan,{orderId:id,version:1,reason:"Valor lançado errado",status:"pendente",
        details:next,stock:[],office:[{name:"Filtro",qty:1,unitCost:9000}],
        actor:"gerente@teste.local",...create("gerente")});
      tx.update(os,{...next,...update("gerente")});
    });
    const part=f(manager,"externalItems",editId+"-piece-0");
    const line=writeBatch(manager);
    line.set(part,{orderId:id,name:"Filtro",brand:"",qty:1,unitCost:9000,date:order.date,
      supplierName:"Oficina Modelo",installments:1,paymentMethod:"pix",dueDate:"2026-04-10",
      billingPosted:true,...create("gerente")});
    line.update(os,{directCost:9000,lastExternalId:part.id,...update("gerente")});
    await line.commit();
    await setDoc(f(manager,"payables",editId+"-bill-1"),{purchaseId:"",orderId:id,
      sourceId:editId,componentType:"os_edicao",supplierName:"Oficina Modelo",responsible:"Oficina Modelo",
      component:"Mão de obra: R$ 200,00 · Filtro: R$ 90,00",amount:29000,installment:1,
      installments:1,dueDate:"2026-04-10",paymentMethod:"pix",paid:false,...create("gerente")});
    const finish=writeBatch(manager);
    finish.update(plan,{status:"concluida",...update("gerente")});
    finish.update(os,{editPending:false,...update("gerente")});
    await finish.commit();
    assert.equal((await getDocFromServer(os)).get("directCost"),9000);
    await denied(updateDoc(os,{description:"Edição sem plano",...update("gerente")}));
  });
  await t.test("Migração preserva valor e restringe mudanças ao admin", async () => {
    const bill = f(buyer, "payables", "conta-legada");
    await setDoc(bill, {
      purchaseId: "pedido", supplierName: "Oficina", responsible: "Comprador",
      amount: 12345, installment: 1, installments: 1,
      dueDate: "2026-04-10", paid: false, ...create("buyer"),
    });
    await denied(updateDoc(bill, {paymentMethod: "nao_informado", ...update("buyer")}));
    await updateDoc(f(admin, "payables", "conta-legada"), {paymentMethod: "nao_informado", ...update("adm")});
    assert.equal((await getDocFromServer(f(admin, "payables", "conta-legada"))).get("amount"), 12345);
    await denied(updateDoc(f(admin, "payables", "conta-legada"), {paymentMethod: "pix", ...update("adm")}));
    const marker = f(admin, "settings", "schemaMigration");
    await setDoc(marker, {version: 1, ...create("adm")});
    await denied(updateDoc(marker, {version: 1, ...update("adm")}));
    await updateDoc(marker, {version: 2, ...update("adm")});
  });
});
