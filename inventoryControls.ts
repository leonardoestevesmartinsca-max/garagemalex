import { doc, runTransaction, type Transaction } from "firebase/firestore";
import { base, ref, db, created, updated, create, edit } from "./data";
async function read(tx: Transaction, c: string, id: string) {
  const r = (await tx.get(ref(c, id))).data();
  if (!r) throw Error("Registro de origem indisponível.");
  return r;
}
function inventory(
  kind: string,
  lotId: string,
  orderId: string,
  reservationId: string,
  qty: number,
  date: string,
  reason: string,
) {
  const applying = kind === "consumo",
    entry = doc(base(applying ? "movements" : "inventoryControls"));
  if (!Number.isSafeInteger(qty) || qty <= 0)
    throw Error("Informe uma quantidade inteira positiva.");
  return runTransaction(db!, async (tx) => {
    let l = lotId,
      o = orderId,
      rid = reservationId;
    if (rid) {
      const r = await read(tx, "reservations", rid);
      l = r.lotId;
      o = r.orderId;
      if (qty > r.remaining) throw Error("Quantidade superior à reserva.");
    }
    const lot = await read(tx, "lots", l),
      order = o ? await read(tx, "orders", o) : undefined;
    const free = lot.balance - (lot.reserved || 0),
      audit = updated();
    if (["reserva", "ajuste_saida"].includes(kind) && qty > free)
      throw Error("Saldo livre insuficiente.");
    if (kind === "reserva") {
      rid = entry.id;
      tx.set(ref("reservations", rid), {
        lotId: l,
        orderId: o,
        qty,
        remaining: qty,
        date,
        lastControl: entry.id,
        ...created(),
      });
    } else if (rid) {
      const r = await read(tx, "reservations", rid);
      tx.update(ref("reservations", rid), {
        remaining: r.remaining - qty,
        lastControl: entry.id,
        ...audit,
      });
    }
    if (applying) {
      tx.update(ref("lots", l), {
        balance: lot.balance - qty,
        reserved: lot.reserved - qty,
        lastMove: entry.id,
        ...audit,
      });
      tx.update(ref("orders", o), {
        reservedUnits: order!.reservedUnits - qty,
        materials: order!.materials + lot.unitCost * qty,
        lastMove: entry.id,
        ...audit,
      });
      tx.set(entry, {
        kind,
        lotId: l,
        orderId: o,
        purchaseId: lot.purchaseId,
        reservationId: rid,
        qty,
        date,
        ...created(),
      });
      return;
    }
    const delta = ["reserva", "ajuste_entrada"].includes(kind) ? qty : -qty;
    if (order) {
      tx.update(ref("orders", o), {
        reservedUnits: (order.reservedUnits || 0) + delta,
        lastReservation: entry.id,
        ...audit,
      });
      tx.update(ref("lots", l), {
        reserved: (lot.reserved || 0) + delta,
        lastControl: entry.id,
        ...audit,
      });
    } else
      tx.update(ref("lots", l), {
        balance: lot.balance + delta,
        adjustment: (lot.adjustment || 0) + delta,
        lastControl: entry.id,
        ...audit,
      });
    tx.set(entry, {
      kind,
      lotId: l,
      orderId: o,
      reservationId: rid,
      qty,
      date,
      reason,
      ...created(),
    });
  });
}
export const reserve = (
  l: string,
  o: string,
  q: number,
  d: string,
  r: string,
) => inventory("reserva", l, o, "", q, d, r);
export const release = (id: string, q: number, d: string, r: string) =>
  inventory("liberacao", "", "", id, q, d, r);
export const applyReserved = (id: string, q: number, d: string) =>
  inventory("consumo", "", "", id, q, d, "");
export const adjust = (l: string, n: number, d: string, r: string) =>
  inventory(
    n > 0 ? "ajuste_entrada" : "ajuste_saida",
    l,
    "",
    "",
    Math.abs(n),
    d,
    r,
  );
export const openClaim = (
  warrantyId: string,
  date: string,
  reason: string,
  originKind: string,
) =>
  create("warrantyClaims", {
    warrantyId,
    date,
    reason,
    originKind,
    status: "aberta",
    closedDate: "",
    resolution: "",
  });
export const closeClaim = (
  id: string,
  closedDate: string,
  resolution: string,
) =>
  edit("warrantyClaims", id, { status: "encerrada", closedDate, resolution });
export function saveAlerts(
  nearDays: number,
  midDays: number,
  urgentDays: number,
) {
  const target = ref("settings", "alerts");
  return runTransaction(db!, async (tx) => {
    const exists = (await tx.get(target)).exists();
    const values = { nearDays, midDays, urgentDays };
    if (exists) tx.update(target, { ...values, ...updated() });
    else tx.set(target, { ...values, ...created() });
  });
}
export function refund(
  paymentId: string,
  amount: number,
  date: string,
  reason: string,
) {
  const entry = doc(base("refunds"));
  return runTransaction(db!, async (tx) => {
    const p = await read(tx, "payments", paymentId);
    const refunded = (p.refunded || 0) + amount;
    if (refunded > p.amount) throw Error("Reembolso superior ao valor pago.");
    tx.update(ref("payments", paymentId), {
      refunded,
      lastRefund: entry.id,
      ...updated(),
    });
    tx.set(entry, { paymentId, amount, date, reason, ...created() });
  });
}
