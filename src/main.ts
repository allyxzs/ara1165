
import { readFileSync, writeFileSync } from "node:fs";
import { analisar, demo, type Resultado, type Texto } from "./core.ts";
import { graficoSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2);
const li = args.includes("--lang") ? ({ pt: 1, es: 2 } as Record<string, number>)[args[args.indexOf("--lang") + 1]] ?? 0 : 0;
const texto = (t: Texto): string => [t.en, t.pt, t.es][li];
function mostrar(r: Resultado): void {
  console.log(`care_hours=${r.metrics.care_hours} breaks=${r.metrics.breaks} sleep=${r.metrics.sleep} balance=${r.score} suggested_breaks=${r.suggestedBreaks}`);
  console.log(texto(r.headline));
  for (const i of r.items) console.log("-", texto(i));
}
const cmd = args[0];
if (cmd === "--version" || cmd === "version") console.log("ara1165 1.0.0");
else if (cmd === "demo") mostrar(demo());
else if (cmd === "routine") {
  if (!args[1]) { console.error("usage: routine <file.json>"); process.exit(2); }
  try { mostrar(analisar(JSON.parse(readFileSync(args[1], "utf-8")))); }
  catch (e) { console.error("error:", e instanceof Error ? e.message : e); process.exit(2); }
} else if (cmd === "grafico") {
  const destino = args[1];
  if (destino) { writeFileSync(destino, graficoSVG()); console.log("wrote", destino); }
  else process.stdout.write(graficoSVG());
} else if (cmd === "serve") serve();
else console.log("ARA 1165 Caregiver Companion\nusage: ara1165 demo|routine <file.json>|grafico [path]|serve|--version [--lang en|pt|es]");
