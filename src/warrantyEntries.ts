export type WarrantySource = {id: string; orderId?: string; type?: string; deleted?: boolean; cancelled?: boolean; [key: string]: any};
export type OrderWarranty = WarrantySource & {assetId: string; issuer: string; date: string; endDate: string; coverage: string; virtual?: boolean};

export function warrantyEntries(orders: WarrantySource[], saved: WarrantySource[]): WarrantySource[] {
  const physical = saved.filter(w => !w.deleted && !w.cancelled);
  const covered = new Set(physical.filter(w => w.orderId).map(w => `${w.orderId}:${w.type}`));
  const fromOrders: OrderWarranty[] = [];
  for (const order of orders) {
    if (order.deleted || order.cancelled) continue;
    const number = order.sequence ? String(order.sequence).padStart(4, "0") : order.id.slice(0, 7);
    for (const [field, type, suffix, title] of [
      ["partWarranty", "instalacao", "pecas", "Peças"],
      ["laborWarranty", "servico", "mao-de-obra", "Mão de obra"],
    ]) {
      if (!order[field] || covered.has(`${order.id}:${type}`)) continue;
      fromOrders.push({
        id: `osw-${order.id}-${suffix}`,
        orderId: order.id,
        assetId: order.assetId,
        issuer: order.executorName || order.location || "Garagem",
        type,
        date: order.date,
        endDate: order[field],
        coverage: `${title} da OS ${number}`,
        virtual: true,
      });
    }
  }
  return [...physical, ...fromOrders];
}
