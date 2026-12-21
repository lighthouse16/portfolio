const MARKDOWN_FALLBACKS = new Map([
  ["/", "/index.md"],
  ["/contact", "/contact.md"],
  ["/contact/", "/contact.md"],
]);

const SKIP_PREFIXES = ["/_next/", "/icons/", "/projects/covers/"];
const STATIC_EXT_RE = /\.(?:css|js|mjs|map|png|jpg|jpeg|webp|svg|ico|woff2?|ttf|xml|txt|json|md)$/i;

function parseQuality(acceptHeader, targetType) {
  if (!acceptHeader) return 0;
  let best = -1;
  let specificity = -1;
  const [targetMain, targetSub] = targetType.split("/");

  for (const rawPart of acceptHeader.split(",")) {
    const part = rawPart.trim();
    if (!part) continue;
    const segments = part.split(";").map((s) => s.trim());
    const mediaRange = segments[0].toLowerCase();
    const [main, sub] = mediaRange.split("/");
    if (!main || !sub) continue;

    let matchSpec = -1;
    if (main === targetMain && sub === targetSub) matchSpec = 3;
    else if (main === targetMain && sub === "*") matchSpec = 2;
    else if (main === "*" && sub === "*") matchSpec = 1;
    if (matchSpec < 0) continue;

    let q = 1;
    for (const param of segments.slice(1)) {
      const [k, v] = param.split("=").map((s) => s.trim().toLowerCase());
      if (k === "q" && v !== undefined) {
        const parsed = Number.parseFloat(v);
        q = Number.isFinite(parsed) ? Math.max(0, Math.min(1, parsed)) : 0;
      }
    }

    if (matchSpec > specificity) {
      specificity = matchSpec;
      best = q;
    }
  }

  return best > 0 ? best : 0;
}

export function prefersMarkdown(request) {
  const url = new URL(request.url);
  if (url.searchParams.get("mode") === "agent") return true;

  const accept = request.headers.get("accept") || "";
  if (!accept.toLowerCase().includes("text/markdown")) return false;

  const mdQ = parseQuality(accept, "text/markdown");
  if (mdQ <= 0) return false;
  const htmlQ = parseQuality(accept, "text/html");
  return mdQ >= htmlQ;
}

function resolveMarkdownPath(pathname) {
  if (MARKDOWN_FALLBACKS.has(pathname)) return MARKDOWN_FALLBACKS.get(pathname);
  const projectMatch = pathname.match(/^\/projects\/([a-z0-9-]+)\/?$/i);
  if (projectMatch) return `/projects/${projectMatch[1].toLowerCase()}.md`;
  return null;
}

function appendVaryAccept(headers) {
  const existing = headers.get("vary");
  if (!existing) {
    headers.set("Vary", "Accept");
    return;
  }
  const tokens = existing.split(",").map((t) => t.trim().toLowerCase());
  if (!tokens.includes("accept")) {
    headers.set("Vary", `${existing}, Accept`);
  }
}

function markdownNotFoundResponse(url, method) {
  const body = [
    "# 404 — Page Not Found",
    "",
    `The requested path \`${url.pathname}\` does not exist on https://haidangtrih.me.`,
    "",
    "## Useful links",
    "- [Home (Markdown)](https://haidangtrih.me/index.md)",
    "- [LLMs summary](https://haidangtrih.me/llms.txt)",
    "- [Sitemap](https://haidangtrih.me/sitemap.xml)",
    "- [Contact](https://haidangtrih.me/contact.md)",
    "",
  ].join("\n");

  return new Response(method === "HEAD" ? null : body, {
    status: 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      "Cache-Control": "no-store",
    },
  });
}

function shouldSkipNegotiation(pathname) {
  if (SKIP_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return true;
  if (STATIC_EXT_RE.test(pathname)) return true;
  return false;
}

export async function handleRequest(request, fetchFn = fetch) {
  const method = request.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    return fetchFn(request);
  }

  const url = new URL(request.url);
  if (shouldSkipNegotiation(url.pathname)) {
    return fetchFn(request);
  }

  const wantMarkdown = prefersMarkdown(request);
  if (wantMarkdown) {
    const mdPath = resolveMarkdownPath(url.pathname);
    if (!mdPath) {
      return markdownNotFoundResponse(url, method);
    }

    const mdUrl = new URL(mdPath, url.origin);
    const mdResponse = await fetchFn(
      new Request(mdUrl.toString(), {
        method,
        headers: {
          Accept: "text/markdown, text/plain;q=0.9, */*;q=0.1",
        },
      })
    );

    if (!mdResponse.ok) {
      return markdownNotFoundResponse(url, method);
    }

    const headers = new Headers(mdResponse.headers);
    headers.set("Content-Type", "text/markdown; charset=utf-8");
    appendVaryAccept(headers);
    headers.append("Link", `<${url.origin}/llms.txt>; rel="describedby"`);
    headers.append("Link", `<${url.origin}/sitemap.xml>; rel="sitemap"`);

    return new Response(method === "HEAD" ? null : mdResponse.body, {
      status: 200,
      headers,
    });
  }

  const originResponse = await fetchFn(request);
  const contentType = originResponse.headers.get("content-type") || "";
  if (contentType.includes("text/html") || contentType.includes("text/markdown")) {
    const headers = new Headers(originResponse.headers);
    appendVaryAccept(headers);
    if (originResponse.status === 200 && contentType.includes("text/html")) {
      headers.append("Link", `<${url.origin}/llms.txt>; rel="describedby"`);
      headers.append("Link", `<${url.origin}/sitemap.xml>; rel="sitemap"`);
    }
    return new Response(method === "HEAD" ? null : originResponse.body, {
      status: originResponse.status,
      statusText: originResponse.statusText,
      headers,
    });
  }

  return originResponse;
}

const worker = {
  fetch(request) {
    return handleRequest(request);
  },
};

export default worker;
