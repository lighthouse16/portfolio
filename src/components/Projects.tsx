import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import styles from "./Projects.module.css";

export const Projects = () => (
  <section id="projects" className={styles.section} aria-labelledby="projects-title">
    <div className={`container ${styles.headerGrid}`}>
      <p className="eyebrow">04 / Projects</p>
      <h2 id="projects-title" className={styles.heading}>
        Selected <span className={styles.headingAccent}>work.</span>
      </h2>
    </div>

    <div className={`container ${styles.stage}`}>
      <ul className={styles.cards} role="list">
        {PROJECTS.map(({ slug, title, context, href, cover }) => (
          <li key={slug} className={styles.slot} data-project={slug}>
            <Link href={href} className={styles.card} aria-label={`Open ${title}`}>
              <div className={styles.media}>
                <Image
                  src={cover.src}
                  alt=""
                  width={cover.width}
                  height={cover.height}
                  style={{ objectPosition: cover.position }}
                  sizes="(max-width: 720px) calc(100vw - 32px), 420px"
                />
              </div>
              <div className={styles.caption}>
                <h3>{title}</h3>
                <p>{context}</p>
                <ArrowUpRight className={styles.arrow} size={16} aria-hidden="true" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
