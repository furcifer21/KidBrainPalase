type ShapeStyle = {
  fill?: string
  strokeWidth?: number
  noStroke?: boolean
}

export type Shape =
  | ({
      type: 'circle'
      cx: number
      cy: number
      r: number
    } & ShapeStyle)
  | ({
      type: 'ellipse'
      cx: number
      cy: number
      rx: number
      ry: number
    } & ShapeStyle)
  | ({
      type: 'line'
      x1: number
      y1: number
      x2: number
      y2: number
    } & ShapeStyle)
  | ({
      type: 'rect'
      x: number
      y: number
      width: number
      height: number
      rx?: number
    } & ShapeStyle)
  | ({
      type: 'path'
      d: string
    } & ShapeStyle)

export type DrawingStep = {
  hint: string
  shapes: Shape[]
}

export type DrawingCategory = 'cute' | 'animals' | 'sea' | 'houses'

export type DrawingLesson = {
  id: string
  title: string
  category: DrawingCategory
  viewBox: string
  steps: DrawingStep[]
  /** Готовые картинки шагов. Если есть — показываем их вместо фигур. */
  frames?: string[]
}

export const categories: DrawingCategory[] = ['cute', 'animals', 'sea', 'houses']

export const categoryLabels: Record<DrawingCategory, string> = {
  cute: 'Милые штуки',
  animals: 'Зверята',
  sea: 'Море',
  houses: 'Дома',
}
