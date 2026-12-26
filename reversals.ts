import { isOpen } from "./domain";
import { doc, runTransaction } from "firebase/firestore";
import { base, created, db, ref, updated } from "./data";

/** Estorna uma fração de um recebimento ou de uma instalação na OS aberta. */
export async function reverse(
  sourceId: string,
  qty: number,
  date: string,
  reason: string,
) {
  const justification = reason.trim();
  if (!navigator.onLine)
    throw Error("É necessária conexão para registrar a devolução.");
  if (!Number.isSafeInteger(qty) || qty <= 0)
    throw Error("Informe uma quantidade inteira positiva.");
  if (!justification || justification.length > 500)
    throw Error("Informe um motivo com até 500 caracteres.");

  const movement = doc(base("movements"));
  const source = ref("movements", sourceId);
  await runTransaction(db!, async (tx) => {
    const original = (await tx.get(source)).data();
    if (!original || !["entrada", "consumo"].includes(original.kind))
      throw Error("Selecione uma entrada ou uma instalação.");
    const reversed = (original.reversed ?? 0) + qty;
    if (reversed > original.qty)
      throw Error("A quantidade supera o saldo a devolver desse movimento.");
    if (date < original.date)
      throw Error(
        "A devolução deve ocorrer a partir da data do movimento original.",
      );

    const fromReceipt = original.kind === "entrada";
    const lotRef = ref("lots", original.lotId);
    const relatedRef = fromReceipt
      ? ref("purchases", original.purchaseId)
      : ref("orders", original.orderId);
    const [lotSnapshot, relatedSnapshot] = await Promise.all([
      tx.get(lotRef),
      tx.get(relatedRef),
    ]);
    const lot = lotSnapshot.data();
    const related = relatedSnapshot.data();
    if (!lot || !related)
      throw Error("O lote ou o registro de origem está indisponível.");

    const tracking = { lastMove: movement.id, ...updated() };
    if (fromReceipt) {
      if (qty > lot.balance || qty > related.received)
        throw Error(
          "A quantidade supera o saldo disponível para o fornecedor.",
        );
      tx.update(relatedRef, { received: related.received - qty, ...tracking });
    } else {
      if (!["aberta", "agendada", "em_execucao"].includes(related.status))
        throw Error("A devolução de uma instalação exige uma OS ativa.");
      tx.update(relatedRef, {
        materials: related.materials - qty * lot.unitCost,
        ...tracking,
      });
    }
    tx.update(lotRef, {
      balance: lot.balance + (fromReceipt ? -qty : qty),
      ...tracking,
    });
    tx.update(source, { reversed, lastReversal: movement.id, ...updated() });
    tx.set(movement, {
      kind: fromReceipt ? "devolucao_fornecedor" : "devolucao_estoque",
      lotId: original.lotId,
      purchaseId: original.purchaseId,
      orderId: original.orderId,
      sourceId,
      date,
      qty,
      reason: justification,
      ...created(),
    });
  });
}
