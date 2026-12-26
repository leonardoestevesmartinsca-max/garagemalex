import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";
async function load(name) {
  const code = await readFile(
    new URL("../src/" + name + ".ts", import.meta.url),
    "utf8",
  );
  return import(
    "data:text/javascript;base64," +
      Buffer.from(
        ts.transpile(code, {
          target: ts.ScriptTarget.ES2022,
          module: ts.ModuleKind.ES2022,
        }),
      ).toString("base64")
  );
}
const { due, money } = await load("domain"),
  { parseFleet, header } = await load("import");
test("vencimento por qualquer critério e ano bissexto", () => {
  assert.deepEqual(due("2024-02-28", 1, 100000, 10000, 101000, "2024-02-29"), {
    end: "2024-02-29",
    target: 110000,
    status: "Devido",
  });
  assert.equal(
    due("2025-01-01", 180, 100000, 10000, 110001, "2025-01-02").status,
    "Devido",
  );
  assert.equal(
    due("2025-01-01", 180, -1, 0, -1, "2025-01-02").status,
    "Programado",
  );
  assert.match(money(80000), /800,00/);
});
test("CSV rejeita datas inválidas e placas normalizadas duplicadas", () => {
  const r = "ABC-1D23;carreta;Modelo;F1;;2024-02-29;ativo";
  assert.equal(parseFleet(header + "\n" + r)[0].km, -1);
  assert.throws(() => parseFleet([header, r, r.replace("-", "")].join("\n")));
  assert.throws(() => parseFleet(header + "\n" + r.replace("2024", "2023")));
});
