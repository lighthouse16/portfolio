import type { ReactNode } from "react";
import { SystemDiagram, WorkerSequence } from "./DiagramDrawings";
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
      <ArchitectureFigure id="reliability" title="Worker ownership and recovery" diagram={<WorkerSequence />}>
        <p>Extraction passes its worker ID to publication. The publishing worker must acquire the raw-post lease before it can persist the listing.</p>
        <p>Implementation references include ADR-001, <code>workers.py</code>, <code>task_queue.py</code> and the concurrency integration tests.</p>
      </ArchitectureFigure>
    </>
  );
}
