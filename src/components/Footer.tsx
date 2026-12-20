"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./Footer.module.css";

export const Footer = () => {
  const pathname = usePathname();

  // Hide footer on case study pages and contact page
  if (pathname && (pathname.startsWith("/projects/") || pathname === "/contact")) {
    return null;
  }

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <p className="eyebrow">06 / Contact</p>
        <Link className={styles.cta} href="/contact" prefetch={false}>
          <span>Interested in applied AI, data, or challenging software problems?</span>
          <strong>Let&apos;s connect and build something useful.</strong>
          <ArrowUpRight aria-hidden="true" />
        </Link>
        <div className={styles.bottom}>
          <p>Hai Dang Trinh · Kowloon, Hong Kong</p>
          <nav aria-label="Social links">
            <a href="https://github.com/lighthouse16" rel="noreferrer" target="_blank">GitHub</a>
            <a href="https://www.linkedin.com/in/lighthouse16/" rel="noreferrer" target="_blank">LinkedIn</a>
            <a href="#top">Back to top ↑</a>
          </nav>
          <p>© {new Date().getFullYear()} Hai Dang Trinh</p>
        </div>
      </div>
    </footer>
  );
};
