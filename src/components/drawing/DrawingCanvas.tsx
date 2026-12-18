import type { DrawingLesson, Shape } from '../../data/drawingTypes'
import './DrawingCanvas.css'

type DrawingCanvasProps = {
  lesson: DrawingLesson
  /** -1 = только призрак цели; иначе шаги 0..n включительно */
  visibleSteps: number
  highlightCurrent?: boolean
  showGhost?: boolean
  className?: string
}

function renderShape(shape: Shape, key: string) {
  const common = {
    key,
    stroke: shape.noStroke ? 'none' : 'currentColor',
    strokeWidth: shape.strokeWidth ?? 2.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: shape.type === 'line' ? 'none' : (shape.fill ?? 'none'),
  }

  switch (shape.type) {
    case 'circle':
      return <circle {...common} cx={shape.cx} cy={shape.cy} r={shape.r} />
    case 'ellipse':
      return (
        <ellipse {...common} cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} />
      )
    case 'line':
      return (
        <line {...common} x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} />
      )
    case 'rect':
      return (
        <rect
          {...common}
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          rx={shape.rx ?? 0}
        />
      )
    case 'path':
      return <path {...common} d={shape.d} />
  }
}

export function DrawingCanvas({
  lesson,
  visibleSteps,
  highlightCurrent = false,
  showGhost = false,
  className = '',
}: DrawingCanvasProps) {
  const lastIndex = lesson.steps.length - 1

  if (lesson.frames && lesson.frames.length > 0) {
    const index =
      visibleSteps < 0 ? 0 : Math.min(visibleSteps, lesson.frames.length - 1)
    const src = `${import.meta.env.BASE_URL}${lesson.frames[index]}`

    return (
      <div className={`drawing-canvas ${className}`.trim()}>
        <img src={src} alt="" />
      </div>
    )
  }

  return (
    <div className={`drawing-canvas ${className}`.trim()}>
      <svg viewBox={lesson.viewBox} role="img" aria-label={lesson.title}>
        {showGhost && (
          <g className="drawing-canvas__ghost">
            {lesson.steps.flatMap((step, stepIndex) =>
              step.shapes.map((shape, shapeIndex) =>
                renderShape(shape, `ghost-${stepIndex}-${shapeIndex}`),
              ),
            )}
          </g>
        )}

        {lesson.steps.map((step, stepIndex) => {
          if (visibleSteps < 0 || stepIndex > visibleSteps) return null

          const isCurrent = highlightCurrent && stepIndex === visibleSteps
          const isDone = visibleSteps === lastIndex && !highlightCurrent

          return (
            <g
              key={stepIndex}
              className={
                isDone
                  ? 'drawing-canvas__done'
                  : isCurrent
                    ? 'drawing-canvas__current'
                    : 'drawing-canvas__past'
              }
            >
              {step.shapes.map((shape, shapeIndex) =>
                renderShape(shape, `${stepIndex}-${shapeIndex}`),
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
