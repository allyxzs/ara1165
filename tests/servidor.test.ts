
import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and routine endpoints", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const addr = srv.address();
  const base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
  try {
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1165", porta: 11650 });
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.equal(demo.score, 80);
    const post = await (await fetch(base + "/api/routine", { method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ careHours: 12, breaks: 2, sleep: 5.5 }) })).json();
    assert.equal(post.score, 80);
    const pagina = await (await fetch(base + "/")).text();
    assert.ok(pagina.includes("ara1165-lang"));
  } finally { srv.close(); }
});
