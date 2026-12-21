import type { ReactNode } from "react";
import { AnnouncementPipeline, SystemDiagram } from "./DiagramDrawings";
import styles from "./AppLynk.module.css";

function ArchitectureFigure({ id, title, scrollHint, diagram, children }: {
  id: string;
  title: string;
  scrollHint?: string;
  diagram: ReactNode;
  children?: ReactNode;
}) {
  return (
    <figure className={styles.diagramFigure} aria-labelledby={id}>
      <div className={styles.diagramHeader}>
        <h3 id={id}>{title}</h3>
        {scrollHint && <span className={styles.diagramScrollHint} aria-hidden="true">{scrollHint}</span>}
      </div>
      <div className={styles.diagramViewport} role="region" aria-labelledby={id} tabIndex={0}>
        {diagram}
      </div>
      {children && <figcaption className={styles.diagramCaption}>{children}</figcaption>}
    </figure>
  );
}

export default function ArchitectureDiagrams() {
  return (
    <>
      <ArchitectureFigure
        id="pipeline"
        title="System architecture"
        scrollHint="Scroll horizontally →"
        diagram={<SystemDiagram />}
      />
      <ArchitectureFigure id="processing-pipeline" title="From raw posts to listings" diagram={<AnnouncementPipeline />}>
        <p>Automated extraction and source verification route each raw post to publication, manual review, or rejection.</p>
      </ArchitectureFigure>
    </>
  );
}
