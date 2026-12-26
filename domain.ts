export const today = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(
    new Date(),
  );
export const money = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    v / 100,
  );
export function due(
  date: string,
  days: number,
  km: number,
  interval: number,
  current: number,
  asOf = today(),
) {
  const next = new Date(date + "T12:00:00Z");
  next.setUTCDate(next.getUTCDate() + days);
  const end = days ? next.toISOString().slice(0, 10) : "";
  const target = interval && km >= 0 ? km + interval : -1;
  const status =
    (end && end <= asOf) || (target >= 0 && current >= target)
      ? "Devido"
      : target >= 0 && current < 0
        ? "Odômetro indisponível"
        : "Programado";
  return { end, target, status };
}
export function esc(v: unknown) {
  return String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
}
export const isOpen = (status: string) =>
  ["aberta", "agendada", "em_execucao"].includes(status);
export const purchaseValue = (p: Record<string, any>) =>
  (p.qty || 0) * (p.unitCost || 0) - (p.discount || 0) + (p.freight || 0);
