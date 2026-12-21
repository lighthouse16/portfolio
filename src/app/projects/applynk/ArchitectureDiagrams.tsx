import type { ReactNode } from "react";
import { AnnouncementPipeline, SystemDiagram } from "./DiagramDrawings";
import styles from "./AppLynk.module.css";

function ArchitectureFigure({ id, title, diagram, children }: {
  id: string;
  title: string;
  diagram: ReactNode;
  children?: ReactNode;
}) {
  return (
    <figure className={styles.diagramFigure} aria-labelledby={id}>
      <div className={styles.diagramHeader}>
        <h3 id={id}>{title}</h3>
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
      <ArchitectureFigure id="pipeline" title="System architecture" diagram={<SystemDiagram />} />
      <ArchitectureFigure id="processing-pipeline" title="Announcement processing pipeline" diagram={<AnnouncementPipeline />}>
        <p>Automated extraction and source validation determine whether an announcement is published, reviewed, or rejected.</p>
      </ArchitectureFigure>
    </>
  );
}
