import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import ts from 'typescript';
const source = await readFile(new URL('../src/warrantyEntries.ts', import.meta.url), 'utf8');
const {warrantyEntries} = await import('data:text/javascript;base64,' + Buffer.from(ts.transpile(source, {
  target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022,
})).toString('base64'));

test('garantia da peça da OS 003 aparece sem cadastro separado', () => {
  const order = {id:'os-003',sequence:3,assetId:'ABC1D23',date:'2026-03-11',
    executorName:'Oficina Modelo',partWarranty:'2027-03-11',laborWarranty:''};
  const result = warrantyEntries([order], []);
  assert.equal(result.length,1);
  assert.equal(result[0].coverage,'Peças da OS 0003');
  assert.equal(result[0].endDate,'2027-03-11');
  assert.equal(result[0].virtual,true);
  const saved = {...result[0],id:'garantia-manual',virtual:false};
  assert.deepEqual(warrantyEntries([order],[saved]),[saved]);
});

test('garantias de peça e mão de obra aparecem separadas', () => {
  const order = {id:'os-004',sequence:4,assetId:'ABC1D23',date:'2026-03-11',
    location:'Garagem',partWarranty:'2027-03-11',laborWarranty:'2026-09-11'};
  const result = warrantyEntries([order], []);
  assert.deepEqual(result.map(w => w.type), ['instalacao','servico']);
});
