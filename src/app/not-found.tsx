import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="container"
      style={{
        minHeight: "70vh",
        display: "grid",
        alignContent: "center",
        gap: "16px",
        padding: "140px 0 96px",
      }}
    >
      <p className="eyebrow">404</p>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 550, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
        Page not found.
      </h1>
      <p style={{ maxWidth: "40rem", color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.6 }}>
        The page you requested does not exist or may have moved. Use the links below to navigate back to the portfolio or browse its machine-readable index.
      </p>
      <nav aria-label="Recovery links" style={{ display: "flex", flexWrap: "wrap", gap: "12px 24px", marginTop: "8px", fontSize: "0.95rem" }}>
        <Link href="/" style={{ color: "var(--link-blue)" }}>Home</Link>
        <Link href="/contact/" style={{ color: "var(--link-blue)" }}>Contact</Link>
        <a href="/sitemap.xml" style={{ color: "var(--link-blue)" }}>Sitemap</a>
        <a href="/llms.txt" style={{ color: "var(--link-blue)" }}>llms.txt</a>
      </nav>
    </div>
  );
}
