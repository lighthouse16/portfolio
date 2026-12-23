import styles from "@/app/projects/applynk/AppLynk.module.css";

const FOCAL_FILL = "color-mix(in srgb, var(--link-blue) 5%, var(--white))";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1120 320"
      role="img"
      aria-labelledby="cd-tx-title cd-tx-desc"
    >
      <title id="cd-tx-title">Candyydate — event booking and payment reconciliation flow</title>
      <desc id="cd-tx-desc">
        Transaction flow: reserving a seat precedes external checkout and verified payment. The
        system then rechecks booking eligibility and capacity. A valid payment confirms the booking
        and records settlement; a conflict (such as an expired hold claimed by another attendee
        before a late payment arrives) still records the payment and routes it to staff review and
        refund handling instead of confirming a second booking.
      </desc>
      <defs>
        <marker id="cd-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
        <marker id="cd-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2">
          <path d="M188 160H220" stroke="var(--muted)" markerEnd="url(#cd-arrow-gray)" />
          <path d="M384 160H416" stroke="var(--muted)" markerEnd="url(#cd-arrow-gray)" />
          <path d="M580 160H612" stroke="var(--link-blue)" markerEnd="url(#cd-arrow-blue)" />
          {/* Valid branch UP */}
          <path d="M792 136H824V92H856" stroke="var(--link-blue)" markerEnd="url(#cd-arrow-blue)" />
          {/* Conflict branch DOWN */}
          <path d="M792 184H824V228H856" stroke="var(--muted)" markerEnd="url(#cd-arrow-gray)" />
        </g>

        <text x="824" y="80" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="500" letterSpacing="0.05em" fill="var(--link-blue)">
          VALID
        </text>
        <text x="824" y="248" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="500" letterSpacing="0.05em" fill="var(--muted)">
          CONFLICT
        </text>

        {/* Neutral nodes */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="28" y="116" width="160" height="88" rx="8" />
          <rect x="220" y="116" width="164" height="88" rx="8" />
          <rect x="416" y="116" width="164" height="88" rx="8" />
          <rect x="856" y="184" width="236" height="88" rx="8" />
        </g>
        {/* Focal nodes (recheck + valid outcome) */}
        <rect x="612" y="116" width="180" height="88" rx="8" fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2" />
        <rect x="856" y="48" width="236" height="88" rx="8" fill="var(--white)" stroke="var(--link-blue)" strokeWidth="1.2" />

        <g fill="var(--ink)" fontSize="15" fontWeight="600">
          <text x="44" y="148">Reserve seat</text>
          <text x="236" y="148">External checkout</text>
          <text x="432" y="148">Verified payment</text>
          <text x="628" y="148">Recheck state</text>
          <text x="872" y="80">Confirm booking</text>
          <text x="872" y="216">Payment review</text>
        </g>
        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11">
          <text x="44" y="172">Timed seat hold</text>
          <text x="44" y="188">Transactional check</text>
          <text x="236" y="172">Hosted payment</text>
          <text x="236" y="188">Server-set pricing</text>
          <text x="432" y="172">Provider webhook</text>
          <text x="432" y="188">Not client redirect</text>
          <text x="628" y="172" fill="var(--link-blue)">Eligibility &amp; cap</text>
          <text x="628" y="188">Guards late events</text>
          <text x="872" y="104">Issue confirmation</text>
          <text x="872" y="120">Retain settlement</text>
          <text x="872" y="240">Record payment</text>
          <text x="872" y="256">Refund if needed</text>
        </g>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 360 528"
      role="img"
      aria-labelledby="cd-tx-m-title cd-tx-m-desc"
      style={{ minWidth: 0 }}
    >
      <title id="cd-tx-m-title">Candyydate — booking and payment reconciliation flow, mobile</title>
      <desc id="cd-tx-m-desc">
        Reserving a seat leads to external checkout, verified payment, and rechecking eligibility
        and capacity. Both outcomes retain the financial record: valid confirms the booking, while a
        conflict routes the payment to staff review and refund handling.
      </desc>
      <defs>
        <marker id="cd-m-arrow-gray" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--muted)" />
        </marker>
        <marker id="cd-m-arrow-blue" markerWidth="6" markerHeight="6" viewBox="0 0 8 8" refX="7" refY="4" orient="auto">
          <path d="M0 1L7 4L0 7Z" fill="var(--link-blue)" />
        </marker>
      </defs>

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeWidth="1.2">
          <path d="M180 84V108" stroke="var(--muted)" markerEnd="url(#cd-m-arrow-gray)" />
          <path d="M180 168V192" stroke="var(--muted)" markerEnd="url(#cd-m-arrow-gray)" />
          <path d="M180 252V276" stroke="var(--link-blue)" markerEnd="url(#cd-m-arrow-blue)" />
          <path d="M124 336V368H92V396" stroke="var(--link-blue)" markerEnd="url(#cd-m-arrow-blue)" />
          <path d="M236 336V368H268V396" stroke="var(--muted)" markerEnd="url(#cd-m-arrow-gray)" />
        </g>

        <text x="84" y="384" textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fontWeight="500" letterSpacing="0.04em" fill="var(--link-blue)">
          VALID
        </text>
        <text x="276" y="384" textAnchor="start" fontFamily="var(--font-mono)" fontSize="10" fontWeight="500" letterSpacing="0.04em" fill="var(--muted)">
          CONFLICT
        </text>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1">
          <rect x="28" y="24" width="304" height="60" rx="8" />
          <rect x="28" y="108" width="304" height="60" rx="8" />
          <rect x="28" y="192" width="304" height="60" rx="8" />
          <rect x="188" y="396" width="156" height="108" rx="8" />
        </g>
        <rect x="28" y="276" width="304" height="60" rx="8" fill={FOCAL_FILL} stroke="var(--link-blue)" strokeWidth="1.2" />
        <rect x="16" y="396" width="156" height="108" rx="8" fill="var(--white)" stroke="var(--link-blue)" strokeWidth="1.2" />

        <g textAnchor="middle" fill="var(--ink)" fontSize="14.5" fontWeight="600">
          <text x="180" y="48">Reserve seat</text>
          <text x="180" y="132">External checkout</text>
          <text x="180" y="216">Verified payment</text>
          <text x="180" y="300">Recheck eligibility &amp; cap</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5">
          <text x="180" y="68">Timed hold · transactional</text>
          <text x="180" y="152">Hosted · server-set pricing</text>
          <text x="180" y="236">Provider confirmation</text>
          <text x="180" y="320" fill="var(--link-blue)">Guards late settlement</text>
        </g>

        <g textAnchor="middle" fill="var(--ink)" fontSize="13.5" fontWeight="600">
          <text x="94" y="424">Confirm</text>
          <text x="94" y="442">booking</text>
          <text x="266" y="424">Payment</text>
          <text x="266" y="442">review</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
          <text x="94" y="468">Confirmed</text>
          <text x="94" y="484">Settlement kept</text>
          <text x="266" y="468">Record payment</text>
          <text x="266" y="484">Refund if needed</text>
        </g>
      </g>
    </svg>
  );
}

export default function CandyydateTransactionDiagram() {
  return (
    <figure className={styles.diagramFigure} aria-label="Candyydate booking and payment state flow">
      <div
        className={styles.diagramViewport}
        role="region"
        aria-label="Candyydate booking and payment state flow"
      >
        <DesktopDiagram />
        <MobileDiagram />
      </div>
      <figcaption className={styles.diagramCaption}>
        <p>
          Both outcomes preserve the financial record; only the valid branch confirms the booking
          and releases private venue details.
        </p>
      </figcaption>
    </figure>
  );
}
