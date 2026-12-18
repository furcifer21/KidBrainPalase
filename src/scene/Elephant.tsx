export function Elephant({ className }: { className?: string }) {
  return (
    <div className={`elephant${className ? ` ${className}` : ''}`} aria-hidden>
      <svg className="elephant__svg" viewBox="0 0 220 190" role="img">
        <title>Слон с кистью</title>
        <ellipse className="elephant__shadow" cx="108" cy="178" rx="62" ry="7" />

        <ellipse className="elephant__body" cx="100" cy="118" rx="58" ry="46" />
        <ellipse className="elephant__belly" cx="104" cy="128" rx="36" ry="26" />

        <rect className="elephant__leg" x="62" y="140" width="20" height="32" rx="10" />
        <rect className="elephant__leg" x="108" y="142" width="20" height="32" rx="10" />
        <ellipse className="elephant__toe" cx="72" cy="172" rx="12" ry="6" />
        <ellipse className="elephant__toe" cx="118" cy="174" rx="12" ry="6" />

        <circle className="elephant__head" cx="138" cy="78" r="42" />
        <ellipse className="elephant__shine" cx="124" cy="60" rx="12" ry="8" />

        <g className="elephant__ear elephant__ear--front">
          <ellipse cx="168" cy="74" rx="30" ry="38" />
          <ellipse className="elephant__ear-inner" cx="166" cy="76" rx="16" ry="22" />
        </g>

        <g className="elephant__face">
          <g className="elephant__eye">
            <ellipse cx="128" cy="74" rx="11" ry="13" />
            <circle className="elephant__pupil" cx="130" cy="76" r="6" />
            <circle className="elephant__glint" cx="132" cy="73" r="2.2" />
            <ellipse className="elephant__lid" cx="128" cy="74" rx="11.4" ry="13.4" />
          </g>
          <ellipse className="elephant__cheek" cx="116" cy="90" rx="8" ry="5" />
          <path className="elephant__smile" d="M122 94 Q132 102 144 94" />
        </g>

        <g className="elephant__trunk">
          <path d="M150 102 C166 118, 176 132, 168 148 C160 162, 142 158, 146 144" />
        </g>

        <g className="elephant__brush">
          <rect x="148" y="118" width="10" height="36" rx="4" transform="rotate(-38 153 136)" />
          <rect
            className="elephant__brush-metal"
            x="150"
            y="108"
            width="14"
            height="12"
            rx="3"
            transform="rotate(-38 157 114)"
          />
          <path
            className="elephant__bristles"
            d="M168 86 C178 74, 196 78, 198 96 C186 104, 172 100, 168 86 Z"
          />
          <circle className="elephant__paint-drop" cx="196" cy="108" r="5" />
        </g>

        <g className="elephant__paints">
          <circle cx="36" cy="150" r="9" fill="#ff5d8f" />
          <circle cx="52" cy="164" r="7" fill="#4aa3ff" />
          <circle cx="28" cy="168" r="6" fill="#ffd24a" />
        </g>
      </svg>
    </div>
  )
}
