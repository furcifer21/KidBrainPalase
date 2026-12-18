import { Bear } from './Bear'
import { Octopus } from './Octopus'
import { Parrot } from './Parrot'
import type { SceneTheme } from './theme'
import './scene.css'

function Flower({
  x,
  y,
  color,
  size = 1,
}: {
  x: number
  y: number
  color: string
  size?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0 v22" stroke="#3f9a3a" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="0" cy="-2" r="5.5" fill={color} />
      <circle cx="-6" cy="1" r="5" fill={color} />
      <circle cx="6" cy="1" r="5" fill={color} />
      <circle cx="-3.5" cy="6" r="5" fill={color} />
      <circle cx="3.5" cy="6" r="5" fill={color} />
      <circle cx="0" cy="2" r="3.2" fill="#ffe56a" />
    </g>
  )
}

function Bird({ className }: { className?: string }) {
  return (
    <svg className={`sky-bird ${className ?? ''}`} viewBox="0 0 48 24" aria-hidden>
      <path
        d="M4 14 C12 6, 18 8, 24 14 C30 8, 36 6, 44 14"
        fill="none"
        stroke="#2b4d78"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Palm({ className }: { className?: string }) {
  return (
    <svg className={`palm ${className ?? ''}`} viewBox="0 0 90 120" aria-hidden>
      <path
        d="M46 116 C42 86, 48 64, 45 46"
        fill="none"
        stroke="#c4843a"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M46 116 C43 90, 48 68, 45 50"
        fill="none"
        stroke="#a86c2c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g className="palm__leaves">
        <path d="M45 46 C28 40, 10 48, 4 62 C18 52, 32 50, 45 48 Z" fill="#2fbf6a" />
        <path d="M45 46 C62 38, 80 44, 88 58 C74 50, 60 48, 45 48 Z" fill="#27a85c" />
        <path d="M45 46 C40 28, 28 16, 16 12 C30 22, 38 34, 44 46 Z" fill="#3ad178" />
        <path d="M45 46 C52 26, 66 14, 80 12 C64 24, 54 36, 46 46 Z" fill="#34c46e" />
        <path d="M45 46 C44 26, 46 10, 50 2 C52 16, 50 32, 46 46 Z" fill="#1f9a52" />
        <path d="M45 46 C30 34, 18 34, 8 40 C22 38, 34 42, 45 47 Z" fill="#249e58" />
      </g>
      <circle cx="40" cy="50" r="3.6" fill="#8a5a28" />
      <circle cx="49" cy="52" r="3.3" fill="#7a4e22" />
    </svg>
  )
}

function MeadowScene() {
  return (
    <div className="scene scene--meadow">
      <div className="scene__sun" />
      <div className="scene__cloud scene__cloud--a" />
      <div className="scene__cloud scene__cloud--b" />
      <div className="scene__cloud scene__cloud--c" />
      <Bird className="sky-bird--1" />
      <Bird className="sky-bird--2" />
      <Bird className="sky-bird--3" />
      <Bird className="sky-bird--4" />

      <div className="meadow">
        <svg className="meadow__hills" viewBox="0 0 800 280" preserveAspectRatio="none" aria-hidden>
          <path d="M0 90 C140 20, 260 120, 400 70 C540 20, 660 110, 800 60 V280 H0 Z" fill="#7ed36a" />
          <path d="M0 140 C160 90, 280 170, 430 120 C580 70, 690 160, 800 120 V280 H0 Z" fill="#5fbf4e" />
          <path d="M0 190 C180 150, 320 220, 500 176 C640 140, 730 200, 800 176 V280 H0 Z" fill="#4aaa40" />
        </svg>
        <svg className="meadow__flowers" viewBox="0 0 800 220" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <Flower x={40} y={70} color="#ff6b9d" size={1.15} />
          <Flower x={90} y={110} color="#ffd24a" />
          <Flower x={150} y={80} color="#ff8a4a" size={1.2} />
          <Flower x={210} y={130} color="#c77dff" />
          <Flower x={270} y={90} color="#ff5d8f" size={1.1} />
          <Flower x={330} y={140} color="#ffe56a" />
          <Flower x={390} y={78} color="#ff7eb3" size={1.25} />
          <Flower x={450} y={128} color="#7ad0ff" />
          <Flower x={510} y={88} color="#ffb347" size={1.15} />
          <Flower x={570} y={136} color="#ff6b9d" />
          <Flower x={630} y={82} color="#c77dff" size={1.2} />
          <Flower x={690} y={124} color="#ffd24a" />
          <Flower x={750} y={74} color="#ff8a4a" size={1.1} />
          <Flower x={120} y={160} color="#ff5d8f" size={0.9} />
          <Flower x={360} y={168} color="#ffe56a" size={0.95} />
          <Flower x={600} y={164} color="#7ad0ff" size={0.9} />
        </svg>
        <Bear className="meadow__bear" />
      </div>
    </div>
  )
}

function OceanScene() {
  return (
    <div className="scene scene--ocean">
      <div className="scene__sun scene__sun--sea" />
      <div className="scene__cloud scene__cloud--a" />
      <div className="scene__cloud scene__cloud--b" />
      <Bird className="sky-bird--1" />
      <Bird className="sky-bird--2" />

      <div className="ocean">
        <div className="ocean__water" />
        <svg className="ocean__waves" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden>
          <path
            className="ocean__wave-path ocean__wave-path--a"
            d="M0 40 C80 10, 160 70, 240 40 C320 10, 400 70, 480 40 C560 10, 640 70, 720 40 C760 24, 790 36, 800 40 V120 H0 Z"
          />
          <path
            className="ocean__wave-path ocean__wave-path--b"
            d="M0 62 C90 36, 170 88, 260 62 C350 36, 430 88, 520 62 C610 36, 690 88, 800 58 V120 H0 Z"
          />
        </svg>

        <div className="island island--left">
          <div className="island__sand" />
          <Palm className="palm--left" />
        </div>
        <div className="island island--right">
          <div className="island__sand" />
          <Palm className="palm--right" />
          <Palm className="palm--right-small" />
        </div>
        <div className="island island--far">
          <div className="island__sand" />
          <Palm className="palm--far" />
        </div>

        <Octopus variant="asking" className="ocean__octopus" />
      </div>
    </div>
  )
}

function StudioScene() {
  return (
    <div className="scene scene--studio">
      <div className="scene__sun scene__sun--studio" />
      <div className="scene__cloud scene__cloud--a" />
      <div className="scene__cloud scene__cloud--c" />
      <div className="splat splat--1" />
      <div className="splat splat--2" />
      <div className="splat splat--3" />
      <div className="splat splat--4" />
      <div className="splat splat--5" />
    </div>
  )
}

function AviaryScene() {
  return (
    <div className="scene scene--aviary">
      <div className="scene__sun" />
      <div className="scene__cloud scene__cloud--a" />
      <div className="scene__cloud scene__cloud--b" />
      <div className="scene__cloud scene__cloud--c" />
      <Bird className="sky-bird--2" />
      <Bird className="sky-bird--3" />
      <div className="aviary__hills" />
      <Parrot className="aviary__parrot" />
    </div>
  )
}

export function SceneBackground({ theme }: { theme: SceneTheme }) {
  if (theme === 'ocean') return <OceanScene />
  if (theme === 'studio') return <StudioScene />
  if (theme === 'aviary') return <AviaryScene />
  return <MeadowScene />
}
