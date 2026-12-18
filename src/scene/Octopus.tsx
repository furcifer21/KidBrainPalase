type OctopusProps = {
  variant?: 'logo' | 'asking'
  className?: string
}

export function Octopus({ variant = 'logo', className }: OctopusProps) {
  const asking = variant === 'asking'

  return (
    <div
      className={`octopus octopus--${variant}${className ? ` ${className}` : ''}`}
      aria-hidden
    >
      {asking && (
        <div className="octopus__ask">
          <span className="octopus__ask-mark">?</span>
        </div>
      )}
      <svg className="octopus__svg" viewBox="0 0 220 220" role="img">
        <title>Осьминог</title>
        <ellipse className="octopus__shadow" cx="110" cy="208" rx="64" ry="8" />

        <g className="octopus__arms">
          <path className="octopus__arm octopus__arm--1" d="M72 124 C46 142, 30 168, 42 196" />
          <path className="octopus__arm octopus__arm--2" d="M84 132 C64 156, 58 182, 74 204" />
          <path className="octopus__arm octopus__arm--3" d="M98 136 C90 162, 86 188, 100 208" />
          <path className="octopus__arm octopus__arm--4" d="M122 136 C130 162, 136 188, 120 208" />
          <path className="octopus__arm octopus__arm--5" d="M136 132 C158 156, 164 182, 148 204" />
          <path className="octopus__arm octopus__arm--6" d="M148 124 C176 142, 192 168, 180 196" />
          <path className="octopus__arm octopus__arm--7" d="M64 112 C38 118, 22 140, 34 162" />
          {asking ? (
            <path
              className="octopus__arm octopus__arm--ask"
              d="M156 108 C188 96, 204 68, 188 42"
            />
          ) : (
            <path className="octopus__arm octopus__arm--8" d="M156 112 C184 118, 200 140, 188 162" />
          )}
        </g>

        <g className="octopus__suckers">
          <circle cx="40" cy="176" r="3.1" />
          <circle cx="38" cy="188" r="2.5" />
          <circle cx="66" cy="184" r="3" />
          <circle cx="70" cy="196" r="2.4" />
          <circle cx="94" cy="186" r="2.8" />
          <circle cx="98" cy="200" r="2.3" />
          <circle cx="126" cy="186" r="2.8" />
          <circle cx="124" cy="200" r="2.3" />
          <circle cx="154" cy="184" r="3" />
          <circle cx="150" cy="196" r="2.4" />
          <circle cx="182" cy="176" r="3.1" />
          <circle cx="184" cy="188" r="2.5" />
        </g>

        <ellipse className="octopus__head" cx="110" cy="88" rx="60" ry="56" />
        <ellipse className="octopus__belly" cx="110" cy="104" rx="42" ry="30" />
        <ellipse className="octopus__shine" cx="86" cy="64" rx="18" ry="11" />

        <g className="octopus__face">
          <g className="octopus__eye octopus__eye--left">
            <ellipse cx="88" cy="86" rx="17" ry="19" />
            <circle className="octopus__pupil" cx="91" cy="89" r="8.2" />
            <circle className="octopus__glint" cx="94.5" cy="85" r="3.1" />
            <ellipse className="octopus__lid" cx="88" cy="86" rx="17.5" ry="19.5" />
          </g>
          <g className="octopus__eye octopus__eye--right">
            <ellipse cx="132" cy="86" rx="17" ry="19" />
            <circle className="octopus__pupil" cx="135" cy="89" r="8.2" />
            <circle className="octopus__glint" cx="138.5" cy="85" r="3.1" />
            <ellipse className="octopus__lid" cx="132" cy="86" rx="17.5" ry="19.5" />
          </g>
          <ellipse className="octopus__cheek" cx="70" cy="108" rx="10" ry="6.5" />
          <ellipse className="octopus__cheek" cx="150" cy="108" rx="10" ry="6.5" />
          <path className="octopus__smile" d="M94 116 Q110 130 126 116" />
        </g>
      </svg>
    </div>
  )
}
