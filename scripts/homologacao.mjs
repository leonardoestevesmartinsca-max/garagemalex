// Base fictícia para o Firestore Emulator. Cada execução cria uma empresa nova.
import assert from "node:assert/strict";
import { performance } from "node:perf_hooks";
import { randomUUID } from "node:crypto";
import { initializeApp, deleteApp } from "firebase/app";
import {
  getFirestore,
  connectFirestoreEmulator,
  collection,
  getDocsFromServer,
  query,
  limit,
  startAfter,
  doc,
  getDocFromServer,
  where,
  orderBy,
} from "firebase/firestore";

const address = process.env.FIRESTORE_EMULATOR_HOST;
if (!/^127\.0\.0\.1:\d+$|^localhost:\d+$/.test(address ?? "")) {
  throw Error(
    "Execute o ensaio com FIRESTORE_EMULATOR_HOST apontando para localhost.",
  );
}
const expanded = process.argv.includes("--ampliado");
const orderCount = expanded ? 5000 : 500;
const project = "demo-garagem",
  org = "homolog-" + randomUUID();
const base =
  "http://" +
  address +
  "/v1/projects/" +
  project +
  "/databases/(default)/documents";
const prefix =
  "projects/" +
  project +
  "/databases/(default)/documents/organizations/" +
  org +
  "/";
const stamp = "2026-09-29T15:00:00Z";
const audit = {
  createdBy: "homolog-admin",
  updatedBy: "homolog-admin",
  createdAt: new Date(stamp),
  updatedAt: new Date(stamp),
};
const docs = [];
function add(group, id, data) {
  docs.push({ group, id, data });
}
function month(i) {
  return "2026-" + String(1 + (i % 9)).padStart(2, "0");
}
function plate(i) {
  return "HMG" + String(1000 + i);
}
function typed(v) {
  if (v instanceof Date) return { timestampValue: v.toISOString() };
  if (typeof v === "number") return { integerValue: String(v) };
  if (typeof v === "boolean") return { booleanValue: v };
  return { stringValue: v };
}
function write(c, id, v) {
  return {
    update: {
      name: prefix + c + "/" + id,
      fields: Object.fromEntries(
        Object.entries(v).map(([k, val]) => [k, typed(val)]),
      ),
    },
    currentDocument: { exists: false },
  };
}
add("members", "homolog-admin", { role: "admin", active: true });
for (let i = 0; i < 100; i++) {
  add("assets", plate(i), {
    ...audit,
    plate: plate(i),
    type: i < 50 ? "caminhao" : "carreta",
    model: i < 50 ? "Trator de homologação" : "Carreta de homologação",
    fleet: "F-" + i,
    km: i < 50 ? 80000 + i * 150 : -1,
    date: "2026-09-29",
    status: i % 13 === 0 ? "em_manutencao" : "ativo",
  });
  add("parts", "P" + i, {
    ...audit,
    sku: "P" + i,
    name: "Peça de homologação " + i,
    unit: i % 3 === 0 ? "litro" : "un",
    minimum: 8,
    brand: "Marca " + (i % 5),
  });
}
for (let i = 0; i < 20; i++)
  add("suppliers", "S" + i, {
    ...audit,
    name: "Fornecedor fictício " + i,
    contact: "",
    taxId: "",
    city: "Campinas / SP",
  });

const purchases = [],
  lots = [],
  orders = [];
for (let i = 0; i < 200; i++) {
  const partId = "P" + (i % 100),
    supplierId = "S" + (i % 20),
    unitCost = 2000 + 125 * i,
    buy = "C" + i;
  const received = (expanded ? 100 : 36) + (i % 7),
    receiptId = "REC" + i,
    date = month(i) + "-02";
  const purchase = {
    ...audit,
    partId,
    supplierId,
    brand: "Marca " + (i % 5),
    qty: received,
    received,
    unitCost,
    date,
    invoice: "NF-H-" + i,
    warranty: "2027-09-30",
    lastMove: receiptId,
  };
  purchases.push(purchase);
  add("purchases", buy, purchase);
  lots.push({
    ...audit,
    purchaseId: buy,
    partId,
    received,
    balance: received,
    unitCost,
    lastMove: receiptId,
    date,
  });
  add("movements", receiptId, {
    ...audit,
    kind: "entrada",
    lotId: receiptId,
    purchaseId: buy,
    orderId: "",
    qty: received,
    date,
  });
  add("payments", "PAG" + i, {
    ...audit,
    purchaseId: buy,
    orderId: "",
    date: month(i) + "-12",
    amount: received * unitCost,
    note: "Quitação fictícia",
  });
}
for (let i = 0; i < orderCount; i++) {
  const k = i % 200,
    lot = lots[k],
    qty = 1 + (i % 3),
    orderId = "OS" + i,
    movement = "USO" + i;
  const assetId = plate(i % 100),
    direct = i % 5 === 0,
    labor = 6000 + (i % 16) * 700,
    date = month(k) + "-10";
  const o = {
    ...audit,
    assetId,
    type: i % 3 === 0 ? "troca_oleo" : "corretiva",
    date,
    status: "concluida",
    executor: "equipe" + (i % 4) + "@example.invalid",
    location: "Oficina fictícia " + (i % 4),
    description: "Serviço de homologação",
    labor,
    materials: qty * lot.unitCost,
    lastMove: movement,
    completedDate: month(k) + "-11",
    ...(direct ? { directCost: 4800, lastExternalId: "EXT" + i } : {}),
  };
  orders.push(o);
  add("orders", orderId, o);
  if (direct)
    add("externalItems", "EXT" + i, {
      ...audit,
      orderId,
      name: "Componente de oficina",
      brand: "Teste",
      qty: 2,
      unitCost: 2400,
      date,
    });
  add("movements", movement, {
    ...audit,
    kind: "consumo",
    lotId: "REC" + k,
    purchaseId: "C" + k,
    orderId,
    qty,
    date,
  });
  lot.balance -= qty;
  lot.lastMove = movement;
}
lots.forEach((lot, i) => add("lots", "REC" + i, lot));

const start = performance.now();
for (let pos = 0; pos < docs.length; pos += 200) {
  const writes = docs
    .slice(pos, pos + 200)
    .map(({ group, id, data }) => write(group, id, data));
  const response = await fetch(base + ":commit", {
    method: "POST",
    headers: {
      Authorization: "Bearer owner",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ writes }),
  });
  if (!response.ok)
    throw Error(
      "Falha ao carregar lote " + pos + ": " + (await response.text()),
    );
}
const seeded = performance.now();
const app = initializeApp({
  projectId: project,
  apiKey: "demo",
  appId: "teste",
});
const db = getFirestore(app);
const [host, port] = address.split(":");
connectFirestoreEmulator(db, host, Number(port), {
  mockUserToken: { sub: "homolog-admin", email: "admin@example.invalid" },
});
const col = (name) => collection(db, "organizations", org, name);
let reads = 0,
  requests = 0;
async function pages(c) {
  const all = [];
  let cursor;
  do {
    const page = await getDocsFromServer(
      query(col(c), ...(cursor ? [startAfter(cursor)] : []), limit(200)),
    );
    reads += page.size;
    requests++;
    all.push(...page.docs.map((d) => ({ ...d.data(), id: d.id })));
    cursor = page.size === 200 ? page.docs.at(-1) : null;
  } while (cursor);
  return all;
}
try {
  const fleet = await pages("assets");
  assert.equal(fleet.filter((f) => f.type === "caminhao").length, 50);
  assert.equal(fleet.filter((f) => f.type === "carreta").length, 50);
  const [items, suppliers, received, stock, movements, jobs, direct, payments] =
    await Promise.all(
      [
        "parts",
        "suppliers",
        "purchases",
        "lots",
        "movements",
        "orders",
        "externalItems",
        "payments",
      ].map(pages),
    );
  const loaded = performance.now();
  assert.deepEqual(
    [
      items.length,
      suppliers.length,
      received.length,
      stock.length,
      movements.length,
      jobs.length,
      direct.length,
      payments.length,
    ],
    [100, 20, 200, 200, 200 + orderCount, orderCount, orderCount / 5, 200],
  );
  const stockById = new Map(stock.map((d) => [d.id, d]));
  const balance = new Map(),
    applied = new Map(),
    directCost = new Map();
  for (const m of movements) {
    assert.equal(stockById.get(m.lotId).purchaseId, m.purchaseId);
    balance.set(
      m.lotId,
      (balance.get(m.lotId) ?? 0) + (m.kind === "entrada" ? 1 : -1) * m.qty,
    );
    if (m.kind === "consumo")
      applied.set(
        m.orderId,
        (applied.get(m.orderId) ?? 0) + m.qty * stockById.get(m.lotId).unitCost,
      );
  }
  for (const d of direct)
    directCost.set(
      d.orderId,
      (directCost.get(d.orderId) ?? 0) + d.qty * d.unitCost,
    );
  for (const d of stock) {
    assert.equal(d.balance, balance.get(d.id));
    assert.ok(d.balance >= 0);
  }
  for (const o of jobs) {
    assert.equal(o.materials, applied.get(o.id));
    assert.equal(o.directCost ?? 0, directCost.get(o.id) ?? 0);
  }
  const period = (p) => p.supplierId === "S0" && p.date.startsWith("2026-01");
  const filtered = received.filter(period);
  assert.deepEqual(filtered.map((p) => p.id).sort(), ["C0", "C180"]);
  const value = filtered.reduce(
    (total, p) => total + p.received * p.unitCost,
    0,
  );
  assert.equal(
    value,
    purchases
      .filter(period)
      .reduce((total, p) => total + p.received * p.unitCost, 0),
  );
  const mode = (array, field) =>
    array.reduce((sum, row) => sum + (row[field] ?? 0), 0);
  const distinctDays = new Set(jobs.map((j) => j.completedDate));
  assert.equal(distinctDays.size, 9);
  const check = performance.now();
  const constrained = await getDocsFromServer(
    query(
      col("purchases"),
      where("supplierId", "==", "S0"),
      where("date", ">=", "2026-01-01"),
      where("date", "<=", "2026-01-31"),
      orderBy("date"),
      limit(200),
    ),
  );
  assert.deepEqual(constrained.docs.map((d) => d.id).sort(), ["C0", "C180"]);
  const sample = await getDocFromServer(doc(col("assets"), plate(99)));
  assert.equal(sample.get("type"), "carreta");
  console.log(
    JSON.stringify(
      {
        org,
        documents: docs.length,
        vehicles: fleet.length,
        parts: items.length,
        suppliers: suppliers.length,
        purchases: received.length,
        orders: jobs.length,
        movements: movements.length,
        externalItems: direct.length,
        payments: payments.length,
        counts: {
          pagedRequests: requests,
          returnedDocuments: reads,
          filteredDocuments: constrained.size,
        },
        supplierAndMonth: {
          supplier: "S0",
          month: "2026-01",
          count: filtered.length,
          cents: value,
        },
        accountsInCents: {
          payments: mode(payments, "amount"),
          maintenance:
            mode(jobs, "labor") +
            mode(jobs, "materials") +
            mode(jobs, "directCost"),
        },
        elapsedMs: {
          seed: Math.round(seeded - start),
          paginatedReads: Math.round(loaded - seeded),
          reconciliation: Math.round(check - loaded),
          supplierQueryAndVehicle: Math.round(performance.now() - check),
        },
      },
      null,
      2,
    ),
  );
} finally {
  await deleteApp(app);
}
