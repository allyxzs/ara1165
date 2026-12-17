
import { createServer } from "node:http";
import { analisar, demo } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export const PORTA = 11650;
export function criarServidor() {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (url === "/api/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, agente: "ara1165", porta: PORTA }));
    } else if (url === "/api/demo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(demo()));
    } else if (url === "/api/routine" && req.method === "POST") {
      let corpo = "";
      req.on("data", (c) => { corpo += c; });
      req.on("end", () => {
        try {
          const r = analisar(JSON.parse(corpo));
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(r));
        } catch (e) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: String(e instanceof Error ? e.message : e) }));
        }
      });
    } else {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    }
  });
}
export function serve(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () =>
    console.log(`ARA 1165 at http://127.0.0.1:${PORTA}/`));
}
