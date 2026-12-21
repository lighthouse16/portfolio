import assert from "node:assert/strict";
import { handleRequest, prefersMarkdown } from "./worker.js";

const ORIGIN_FILES = new Map([
  ["/", { status: 200, type: "text/html; charset=utf-8", body: "<html><h1>Home</h1></html>", vary: "Accept-Encoding" }],
  ["/index.md", { status: 200, type: "text/markdown; charset=utf-8", body: "# Home\n" }],
  ["/contact/", { status: 200, type: "text/html; charset=utf-8", body: "<html><h1>Contact</h1></html>", vary: "Accept-Encoding" }],
  ["/contact.md", { status: 200, type: "text/markdown; charset=utf-8", body: "# Contact\n" }],
  ["/projects/applynk/", { status: 200, type: "text/html; charset=utf-8", body: "<html><h1>AppLynk</h1></html>", vary: "Accept-Encoding" }],
  ["/projects/applynk.md", { status: 200, type: "text/markdown; charset=utf-8", body: "# AppLynk\n" }],
]);

async function mockFetch(input) {
  const req = input instanceof Request ? input : new Request(input);
  const url = new URL(req.url);
  const entry = ORIGIN_FILES.get(url.pathname);
  if (!entry) {
    return new Response("<html>404</html>", {
      status: 404,
      headers: { "Content-Type": "text/html; charset=utf-8", "Vary": "Accept-Encoding" },
    });
  }
  const headers = { "Content-Type": entry.type };
  if (entry.vary) headers.Vary = entry.vary;
  return new Response(req.method === "HEAD" ? null : entry.body, { status: entry.status, headers });
}

// Accept negotiation checks
assert.equal(prefersMarkdown(new Request("https://haidangtrih.me/", { headers: { Accept: "text/markdown" } })), true);
assert.equal(prefersMarkdown(new Request("https://haidangtrih.me/", { headers: { Accept: "text/markdown, text/html;q=0.9" } })), true);
assert.equal(prefersMarkdown(new Request("https://haidangtrih.me/", { headers: { Accept: "text/markdown;q=0.5, text/html;q=0.9" } })), false);
assert.equal(prefersMarkdown(new Request("https://haidangtrih.me/", { headers: { Accept: "text/markdown;q=0, */*;q=0.8" } })), false);
assert.equal(prefersMarkdown(new Request("https://haidangtrih.me/", { headers: { Accept: "text/html, */*;q=0.8" } })), false);
assert.equal(prefersMarkdown(new Request("https://haidangtrih.me/?mode=agent")), true);

// Homepage markdown response
{
  const res = await handleRequest(new Request("https://haidangtrih.me/", { headers: { Accept: "text/markdown" } }), mockFetch);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "text/markdown; charset=utf-8");
  assert.match(res.headers.get("vary") || "", /accept/i);
  assert.equal(await res.text(), "# Home\n");
}

// Homepage HTML response preserves Vary: Accept
{
  const res = await handleRequest(new Request("https://haidangtrih.me/", { headers: { Accept: "text/html" } }), mockFetch);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "text/html; charset=utf-8");
  assert.equal(res.headers.get("vary"), "Accept-Encoding, Accept");
  assert.equal(await res.text(), "<html><h1>Home</h1></html>");
}

// Project & contact markdown routes
for (const [path, expected] of [
  ["/contact/", "# Contact\n"],
  ["/contact", "# Contact\n"],
  ["/projects/applynk/", "# AppLynk\n"],
]) {
  const res = await handleRequest(new Request(`https://haidangtrih.me${path}`, { headers: { Accept: "text/markdown" } }), mockFetch);
  assert.equal(res.status, 200, path);
  assert.equal(await res.text(), expected);
}

// Nonexistent path returns markdown 404 when Accept: text/markdown
{
  const res = await handleRequest(new Request("https://haidangtrih.me/__ora-404-probe-test", { headers: { Accept: "text/markdown" } }), mockFetch);
  assert.equal(res.status, 404);
  assert.equal(res.headers.get("content-type"), "text/markdown; charset=utf-8");
  assert.match(res.headers.get("vary") || "", /accept/i);
  const body = await res.text();
  assert.match(body, /llms\.txt/);
  assert.match(body, /sitemap\.xml/);
  assert.ok(body.length >= 20);
}

// Nonexistent path returns HTML 404 with Vary: Accept for browsers
{
  const res = await handleRequest(new Request("https://haidangtrih.me/__ora-404-probe-test", { headers: { Accept: "text/html" } }), mockFetch);
  assert.equal(res.status, 404);
  assert.equal(res.headers.get("content-type"), "text/html; charset=utf-8");
  assert.equal(res.headers.get("vary"), "Accept-Encoding, Accept");
}

// Missing project slug markdown returns markdown 404
{
  const res = await handleRequest(new Request("https://haidangtrih.me/projects/does-not-exist/", { headers: { Accept: "text/markdown" } }), mockFetch);
  assert.equal(res.status, 404);
  assert.equal(res.headers.get("content-type"), "text/markdown; charset=utf-8");
}

// HEAD returns empty body
{
  const res = await handleRequest(new Request("https://haidangtrih.me/", { method: "HEAD", headers: { Accept: "text/markdown" } }), mockFetch);
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "");
}

// ?mode=agent returns markdown even with browser Accept header
{
  const res = await handleRequest(new Request("https://haidangtrih.me/?mode=agent", { headers: { Accept: "text/html" } }), mockFetch);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "text/markdown; charset=utf-8");
}

console.log("ALL CLOUDFLARE WORKER ASSERTIONS PASSED!");
