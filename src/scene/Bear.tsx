export function Bear({ className }: { className?: string }) {
  return (
    <div className={`bear${className ? ` ${className}` : ''}`} aria-hidden>
      <svg className="bear__svg" viewBox="0 0 180 170" role="img">
        <title>Медведь</title>
        <ellipse className="bear__shadow" cx="90" cy="158" rx="48" ry="7" />
        <ellipse className="bear__body" cx="90" cy="112" rx="42" ry="36" />
        <ellipse className="bear__belly" cx="90" cy="120" rx="26" ry="22" />
        <circle className="bear__ear" cx="58" cy="52" r="16" />
        <circle className="bear__ear" cx="122" cy="52" r="16" />
        <circle className="bear__ear-inner" cx="58" cy="54" r="8" />
        <circle className="bear__ear-inner" cx="122" cy="54" r="8" />
        <circle className="bear__head" cx="90" cy="70" r="36" />
        <ellipse className="bear__muzzle" cx="90" cy="84" rx="18" ry="14" />
        <ellipse className="bear__nose" cx="90" cy="78" rx="7" ry="5" />
        <g className="bear__eye">
          <circle cx="76" cy="66" r="5.5" />
          <circle cx="104" cy="66" r="5.5" />
          <circle className="bear__glint" cx="78" cy="64" r="1.8" />
          <circle className="bear__glint" cx="106" cy="64" r="1.8" />
        </g>
        <path className="bear__smile" d="M82 90 Q90 96 98 90" />
        <ellipse className="bear__paw" cx="58" cy="132" rx="14" ry="10" />
        <ellipse className="bear__paw" cx="122" cy="132" rx="14" ry="10" />
        <g className="bear__wave">
          <ellipse className="bear__paw" cx="138" cy="108" rx="12" ry="16" transform="rotate(24 138 108)" />
        </g>
      </svg>
    </div>
  )
}
