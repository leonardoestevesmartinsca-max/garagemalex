export const header = "plate;type;model;fleet;km;date;status";
export function parseFleet(raw: string) {
  const lines = raw
    .replace(/^\uFEFF/, "")
    .trim()
    .split(/\r?\n/);
  if (lines.shift() !== header)
    throw Error("Use o cabeçalho do modelo, mantendo a ordem das colunas.");
  if (!lines.length || lines.length > 50)
    throw Error("Importe de 1 a 50 ativos por arquivo.");
  const seen = new Set<string>();
  return lines.map((line, i) => {
    const fields = line.split(";").map((s) => s.trim());
    const [plateIn, type, model, fleet, reading, date, status] = fields,
      plate = plateIn.toUpperCase().replace("-", ""),
      km = reading === "" ? -1 : Number(reading);
    if (
      fields.length !== 7 ||
      !/^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(plate) ||
      seen.has(plate) ||
      !["caminhao", "carreta"].includes(type) ||
      !model ||
      !Number.isSafeInteger(km) ||
      km < -1 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date ||
      !["ativo", "em_manutencao", "inativo", "vendido"].includes(status)
    )
      throw Error("Linha " + (i + 2) + " inválida ou placa duplicada.");
    seen.add(plate);
    return { plate, type, model, fleet, km, date, status };
  });
}
