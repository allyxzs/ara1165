
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analisar, demo } from "../src/core.ts";
import { graficoSVG } from "../src/grafico.ts";
import { PAGINA } from "../src/pagina.ts";

test("demo values", () => {
  const r = demo();
  assert.equal(r.score, 80); assert.equal(r.suggestedBreaks, 6);
});
test("validation", () => {
  assert.throws(() => analisar({ careHours: 25, breaks: 1, sleep: 7 }));
  assert.throws(() => analisar({ careHours: 8, breaks: -1, sleep: 7 }));
  assert.throws(() => analisar({ careHours: 8, breaks: 1, sleep: 20 }));
});
test("no breaks and short sleep lower the score", () => {
  const leve = analisar({ careHours: 6, breaks: 4, sleep: 8 });
  const pesado = analisar({ careHours: 16, breaks: 0, sleep: 4 });
  assert.ok(pesado.score < leve.score);
  assert.ok(pesado.items.some((i) => i.pt.includes("sono")));
});
test("trilingual page: selector, storage, same keys", () => {
  for (const trecho of ["localStorage", "ara1165-lang", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
    "Caregiver Companion", "Companheiro de Cuidadores", "Compañero de Cuidadores"])
    assert.ok(PAGINA.includes(trecho), trecho);
  const m = PAGINA.match(/<script id="i18n" type="application\/json">([\s\S]*?)<\/script>/);
  assert.ok(m);
  const dict = JSON.parse(m[1]);
  const chaves = Object.keys(dict.en).sort();
  assert.deepEqual(Object.keys(dict.pt).sort(), chaves);
  assert.deepEqual(Object.keys(dict.es).sort(), chaves);
});
test("readmes trilingual and linked", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf-8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(readFileSync(new URL("../README.pt-BR.md", import.meta.url), "utf-8").includes("profissional de saúde"));
  assert.ok(readFileSync(new URL("../README.es.md", import.meta.url), "utf-8").includes("profesional de salud"));
});
test("chart deterministic", () => {
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("Balance"));
});
