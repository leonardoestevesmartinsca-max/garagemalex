// Restauração operacional em um destino separado. Use a identidade do operador.
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
const [file, project, org] = process.argv.slice(2);
if (
  !file ||
  !/^[-a-z0-9]+$/.test(project || "") ||
  !/^[-_a-zA-Z0-9]+$/.test(org || "")
)
  throw Error(
    "Uso: node scripts/restore.mjs copia.json projeto-destino empresa-destino",
  );
const backup = JSON.parse(await readFile(file, "utf8"));
const required = [
  "assets",
  "parts",
  "suppliers",
  "purchases",
  "lots",
  "movements",
  "orders",
  "plans",
  "warranties",
  "payments",
  "externalItems",
];
const extra = [
  "reservations",
  "inventoryControls",
  "settings",
  "warrantyClaims",
  "refunds",
];
const collections = [
  ...required,
  ...extra.filter((k) => Array.isArray(backup.data?.[k])),
];
if (
  backup.version !== 1 ||
  !required.every((c) => Array.isArray(backup.data?.[c]))
)
  throw Error("Estrutura de cópia inválida.");
const emulator = process.env.FIRESTORE_EMULATOR_HOST;
if (emulator && !/^(127\.0\.0\.1|localhost):\d+$/.test(emulator))
  throw Error("O emulador deve ser local.");
if (!emulator && project === backup.project)
  throw Error("Escolha um projeto de recuperação separado.");
const token = emulator
  ? "owner"
  : execFileSync("gcloud", ["auth", "print-access-token"], {
      encoding: "utf8",
    }).trim();
const root =
  (emulator ? "http://" + emulator : "https://firestore.googleapis.com") +
  "/v1";
const db = "projects/" + project + "/databases/(default)";
const headers = {
  Authorization: "Bearer " + token,
  "Content-Type": "application/json",
};
const encode = (key, v) => {
  if (["createdAt", "updatedAt"].includes(key)) {
    const sec = v.seconds ?? v._seconds,
      ns = v.nanoseconds ?? v._nanoseconds;
    if (!Number.isInteger(sec) || !Number.isInteger(ns))
      throw Error("Data de auditoria inválida.");
    return {
      timestampValue:
        new Date(sec * 1000).toISOString().slice(0, 19) +
        "." +
        String(ns).padStart(9, "0") +
        "Z",
    };
  }
  if (typeof v === "string") return { stringValue: v };
  if (Number.isSafeInteger(v)) return { integerValue: String(v) };
  if (typeof v === "boolean") return { booleanValue: v };
  throw Error("Tipo desconhecido em " + key);
};
const writes = [];
for (const c of collections) {
  const path = db + "/documents/organizations/" + org + "/" + c;
  const check = await fetch(root + "/" + path + "?pageSize=1", { headers });
  if (!check.ok) throw Error(await check.text());
  if ((await check.json()).documents?.length)
    throw Error(
      "O destino já contém dados em " + c + ". Use uma organização vazia.",
    );
  for (const { id, ...fields } of backup.data[c]) {
    if (typeof id !== "string" || !id || id.includes("/"))
      throw Error("ID inválido em " + c);
    writes.push({
      update: {
        name: path + "/" + id,
        fields: Object.fromEntries(
          Object.entries(fields).map(([k, v]) => [k, encode(k, v)]),
        ),
      },
      currentDocument: { exists: false },
    });
  }
}
let total = 0;
for (let i = 0; i < writes.length; i += 100) {
  const res = await fetch(root + "/" + db + "/documents:commit", {
    method: "POST",
    headers,
    body: JSON.stringify({ writes: writes.slice(i, i + 100) }),
  });
  if (!res.ok)
    throw Error(
      "Interrompido após " +
        total +
        " registros. Use outro destino vazio para repetir. " +
        (await res.text()),
    );
  total += (await res.json()).writeResults.length;
}
console.log(total + " registros restaurados em " + project + " / " + org);
