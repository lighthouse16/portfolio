import styles from "@/app/projects/applynk/AppLynk.module.css";

function DesktopDiagram() {
  return (
    <svg
      className={styles.diagramDesktop}
      viewBox="0 0 1120 330"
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
        <marker
          id="cd-arrow-gray"
          markerWidth="7"
          markerHeight="7"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--muted)" />
        </marker>
        <marker
          id="cd-arrow-blue"
          markerWidth="7"
          markerHeight="7"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--link-blue)" />
        </marker>
      </defs>

      <rect
        x=".75"
        y=".75"
        width="1118.5"
        height="328.5"
        rx="14"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.5"
      />

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
          {/* Linear pre-decision flow */}
          <path d="M188 164H220" stroke="var(--muted)" markerEnd="url(#cd-arrow-gray)" />
          <path d="M384 164H416" stroke="var(--muted)" markerEnd="url(#cd-arrow-gray)" />
          <path d="M580 164H612" stroke="var(--link-blue)" markerEnd="url(#cd-arrow-blue)" />
          {/* Valid branch UP */}
          <path d="M792 140H824V96H856" stroke="var(--link-blue)" markerEnd="url(#cd-arrow-blue)" />
          {/* Conflict branch DOWN */}
          <path d="M792 188H824V232H856" stroke="var(--muted)" markerEnd="url(#cd-arrow-gray)" />
        </g>

        {/* Branch labels */}
        <text x="824" y="84" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--link-blue)">
          Valid
        </text>
        <text x="824" y="252" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--muted)">
          Conflict
        </text>

        {/* Pre-decision nodes */}
        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.4">
          <rect x="28" y="120" width="160" height="88" rx="8" />
          <rect x="220" y="120" width="164" height="88" rx="8" />
          <rect x="416" y="120" width="164" height="88" rx="8" />
        </g>
        {/* Recheck decision highlighted */}
        <rect
          x="612"
          y="120"
          width="180"
          height="88"
          rx="8"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.8"
        />

        {/* Outcome nodes */}
        <rect
          x="856"
          y="52"
          width="236"
          height="88"
          rx="8"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.6"
        />
        <rect
          x="856"
          y="188"
          width="236"
          height="88"
          rx="8"
          fill="var(--paper)"
          stroke="var(--line)"
          strokeWidth="1.4"
        />

        <g fill="var(--ink)" fontSize="15.5" fontWeight="600">
          <text x="42" y="150">Reserve seat</text>
          <text x="234" y="150">External checkout</text>
          <text x="430" y="150">Verified payment</text>
          <text x="626" y="150">Recheck state</text>
          <text x="872" y="82">Confirm booking</text>
          <text x="872" y="218">Staff review &amp; refund</text>
        </g>
        <g fill="var(--muted)" fontSize="12.3">
          <text x="42" y="172">Timed seat hold</text>
          <text x="42" y="190">Transactional check</text>
          <text x="234" y="172">Hosted payment</text>
          <text x="234" y="190">Server-set pricing</text>
          <text x="430" y="172">Provider confirmation</text>
          <text x="430" y="190">Not client redirect</text>
          <text x="626" y="172">Eligibility &amp; capacity</text>
          <text x="626" y="190">Guards late events</text>
          <text x="872" y="104">Issue confirmation</text>
          <text x="872" y="122">Retain settlement record</text>
          <text x="872" y="240">No extra booking created</text>
          <text x="872" y="258">Retain payment record</text>
        </g>
      </g>
    </svg>
  );
}

function MobileDiagram() {
  return (
    <svg
      className={styles.diagramMobile}
      viewBox="0 0 360 540"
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
        <marker
          id="cd-m-arrow-gray"
          markerWidth="6"
          markerHeight="6"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--muted)" />
        </marker>
        <marker
          id="cd-m-arrow-blue"
          markerWidth="6"
          markerHeight="6"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="var(--link-blue)" />
        </marker>
      </defs>

      <rect
        x=".6"
        y=".6"
        width="358.8"
        height="538.8"
        rx="12"
        fill="var(--white)"
        stroke="var(--line)"
        strokeWidth="1.2"
      />

      <g fontFamily="var(--font-google)">
        <g fill="none" strokeLinecap="round" strokeWidth="1.5">
          <path d="M180 82V108" stroke="var(--muted)" markerEnd="url(#cd-m-arrow-gray)" />
          <path d="M180 168V194" stroke="var(--muted)" markerEnd="url(#cd-m-arrow-gray)" />
          <path d="M180 254V280" stroke="var(--link-blue)" markerEnd="url(#cd-m-arrow-blue)" />
          {/* Two branches down */}
          <path d="M126 344V372H94V400" stroke="var(--link-blue)" markerEnd="url(#cd-m-arrow-blue)" />
          <path d="M234 344V372H266V400" stroke="var(--muted)" markerEnd="url(#cd-m-arrow-gray)" />
        </g>

        <text x="86" y="388" textAnchor="end" fontSize="11" fontWeight="600" fill="var(--link-blue)">
          Valid
        </text>
        <text x="274" y="388" textAnchor="start" fontSize="11" fontWeight="600" fill="var(--muted)">
          Conflict
        </text>

        <g fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2">
          <rect x="28" y="22" width="304" height="60" rx="7" />
          <rect x="28" y="108" width="304" height="60" rx="7" />
          <rect x="28" y="194" width="304" height="60" rx="7" />
        </g>
        <rect
          x="28"
          y="280"
          width="304"
          height="64"
          rx="7"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.7"
        />

        <rect
          x="16"
          y="400"
          width="156"
          height="112"
          rx="7"
          fill="var(--white)"
          stroke="var(--link-blue)"
          strokeWidth="1.5"
        />
        <rect
          x="188"
          y="400"
          width="156"
          height="112"
          rx="7"
          fill="var(--paper)"
          stroke="var(--line)"
          strokeWidth="1.2"
        />

        <g textAnchor="middle" fill="var(--ink)" fontSize="14.5" fontWeight="600">
          <text x="180" y="48">Reserve seat</text>
          <text x="180" y="134">External checkout</text>
          <text x="180" y="220">Verified payment</text>
          <text x="180" y="307">Recheck eligibility &amp; capacity</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontSize="11.5">
          <text x="180" y="67">Timed hold · transactional check</text>
          <text x="180" y="153">Hosted payment · server-set pricing</text>
          <text x="180" y="239">Provider confirmation, not redirect</text>
          <text x="180" y="327">Guards late or duplicate settlement</text>
        </g>

        <g textAnchor="middle" fill="var(--ink)" fontSize="13.5" fontWeight="600">
          <text x="94" y="428">Confirm</text>
          <text x="94" y="446">booking</text>
          <text x="266" y="428">Staff review</text>
          <text x="266" y="446">&amp; refund</text>
        </g>
        <g textAnchor="middle" fill="var(--muted)" fontSize="11">
          <text x="94" y="472">Booking confirmed</text>
          <text x="94" y="489">Settlement retained</text>
          <text x="266" y="472">No extra booking</text>
          <text x="266" y="489">Payment retained</text>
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
          Both outcomes retain the financial record independently of booking status; only the valid
          branch confirms the booking and releases private venue details.
        </p>
      </figcaption>
    </figure>
  );
}
