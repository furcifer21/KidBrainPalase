export function Parrot({ className }: { className?: string }) {
  return (
    <div className={`parrot${className ? ` ${className}` : ''}`} aria-hidden>
      <div className="parrot__talk">
        <span className="parrot__word parrot__word--en">Hello!</span>
        <span className="parrot__word parrot__word--ro">Salut!</span>
      </div>
      <svg className="parrot__svg" viewBox="0 0 220 230" role="img">
        <title>Попугай</title>
        <path
          className="parrot__branch"
          d="M18 168 C70 158, 120 176, 206 150"
        />
        <ellipse className="parrot__leaf" cx="48" cy="156" rx="16" ry="8" transform="rotate(-28 48 156)" />
        <ellipse className="parrot__leaf" cx="176" cy="146" rx="18" ry="8" transform="rotate(24 176 146)" />

        <g className="parrot__bird">
          <path
            className="parrot__tail"
            d="M78 150 C60 176, 54 206, 72 214 C86 196, 92 172, 96 154 Z"
          />
          <ellipse className="parrot__body" cx="112" cy="128" rx="40" ry="48" />
          <ellipse className="parrot__belly" cx="118" cy="140" rx="24" ry="30" />
          <g className="parrot__wing">
            <ellipse cx="96" cy="128" rx="22" ry="32" />
            <path d="M84 112 C78 128, 82 150, 98 156" />
          </g>
          <circle className="parrot__head" cx="132" cy="78" r="32" />
          <ellipse className="parrot__crest" cx="128" cy="48" rx="8" ry="14" />
          <ellipse className="parrot__crest parrot__crest--2" cx="140" cy="50" rx="7" ry="12" />
          <g className="parrot__eye">
            <circle cx="142" cy="76" r="10" />
            <circle className="parrot__pupil" cx="145" cy="77" r="5" />
            <circle className="parrot__glint" cx="147" cy="74" r="1.8" />
            <circle className="parrot__lid" cx="142" cy="76" r="10.4" />
          </g>
          <ellipse className="parrot__cheek" cx="128" cy="90" rx="7" ry="4.5" />
          <g className="parrot__beak">
            <path d="M158 78 C176 80, 178 90, 160 94 Z" />
            <path className="parrot__beak-low" d="M158 90 C172 92, 170 102, 156 98 Z" />
          </g>
          <path className="parrot__foot" d="M104 170 v12 M104 182 h10 M118 170 v12 M118 182 h10" />
        </g>
      </svg>
    </div>
  )
}
