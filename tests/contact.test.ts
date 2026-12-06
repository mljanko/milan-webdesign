import { test } from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { POST } from "../src/app/api/contact/route";

const valid = { name: "Testperson", email: "test@example.com", nachricht: "Kontrollierter lokaler Test", paket: "Business Website", referenz: "gartenbau", budget: "" };
const request = (body: unknown) => new NextRequest("http://localhost/api/contact", { method: "POST", body: JSON.stringify(body) });

test("contact processing uses a stubbed email provider; no outgoing network", async (t) => {
  const previousFetch = globalThis.fetch;
  const previousKey = process.env.RESEND_API_KEY;
  const previousContext = process.env.CONTEXT;
  const sent: Record<string, unknown>[] = [];
  let fail = false;
  globalThis.fetch = async (_url, init) => {
    sent.push(JSON.parse(String(init?.body)));
    return Response.json(fail ? { name: "validation_error", message: "Simulated failure" } : { id: "local-test-id" }, { status: fail ? 422 : 200 });
  };
  process.env.RESEND_API_KEY = "re_local_stub_only";
  delete process.env.CONTEXT;
  try {
    await t.test("package price stays separate from an omitted personal budget", async () => {
      assert.equal((await POST(request(valid))).status, 200);
      const email = sent.at(-1)!;
      assert.match(String(email.text), /Paket-Richtpreis: ab CHF 2'500/);
      assert.match(String(email.text), /Eigenes Budget \(optional\): Keine Angabe/);
      assert.match(String(email.text), /Interesse am Konzept: Gartenbau-Konzept/);
      assert.equal(Object.hasOwn(email, "reply_to"), false);
      assert.ok(String(email.html).includes('href="mailto:test@example.com"'));
      assert.ok(String(email.text).includes("E-Mail: test@example.com"));
    });
    await t.test("chosen budget survives package selection; user text is escaped", async () => {
      assert.equal((await POST(request({ ...valid, budget: "Bis CHF 1'500", name: "<b>Test</b>" }))).status, 200);
      assert.match(String(sent.at(-1)!.text), /Eigenes Budget \(optional\): Bis CHF 1'500/);
      assert.match(String(sent.at(-1)!.html), /&lt;b&gt;Test&lt;\/b&gt;/);
    });
    await t.test("absent project is allowed", async () => {
      assert.equal((await POST(request({ ...valid, referenz: "" }))).status, 200);
      assert.doesNotMatch(String(sent.at(-1)!.text), /Interesse am Konzept/);
    });
    await t.test("invalid fields and unknown options never reach the provider", async () => {
      const count = sent.length;
      for (const changes of [{ name: " " }, { email: "invalid" }, { nachricht: "" }, { website: "javascript:alert(1)" }, { paket: "unknown" }, { referenz: "invented" }, { budget: "ab CHF 2'500 (Business)" }]) {
        assert.equal((await POST(request({ ...valid, ...changes }))).status, 422);
      }
      assert.equal(sent.length, count);
    });
    await t.test("malformed JSON, null and large payloads are rejected", async () => {
      assert.equal((await POST(request(null))).status, 400);
      assert.equal((await POST(new NextRequest("http://localhost/api/contact", { method: "POST", body: "{" }))).status, 400);
      assert.equal((await POST(request({ ...valid, nachricht: "x".repeat(31000) }))).status, 413);
    });
    await t.test("honeypot never sends", async () => {
      const count = sent.length;
      assert.equal((await POST(request({ ...valid, contactMeta: "bot" }))).status, 200);
      assert.equal(sent.length, count);
    });
    await t.test("preview and branch deploy contexts block real delivery", async () => {
      const count = sent.length;
      for (const context of ["deploy-preview", "branch-deploy"]) {
        process.env.CONTEXT = context;
        assert.equal((await POST(request(valid))).status, 503);
      }
      delete process.env.CONTEXT;
      assert.equal(sent.length, count);
    });
    await t.test("provider errors and missing configuration give recoverable errors", async () => {
      fail = true;
      assert.equal((await POST(request(valid))).status, 502);
      delete process.env.RESEND_API_KEY;
      assert.equal((await POST(request(valid))).status, 503);
    });
  } finally {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = previousKey;
    if (previousContext === undefined) delete process.env.CONTEXT;
    else process.env.CONTEXT = previousContext;
  }
});
