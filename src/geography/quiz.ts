import type { Country } from '../data/countries'

export type QuestionKind = 'capital' | 'country'

export type QuizQuestion = {
  id: string
  kind: QuestionKind
  subject: string
  options: string[]
  answer: string
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    const current = copy[index]
    copy[index] = copy[swap]
    copy[swap] = current
  }
  return copy
}

function pickOptions(country: Country, all: readonly Country[], field: 'name' | 'capital'): string[] {
  const correct = country[field]
  const others = all.filter((item) => item.id !== country.id && item[field] !== correct)
  const sameRegion = others.filter((item) => item.region === country.region)
  const pool = shuffle(sameRegion.length >= 3 ? sameRegion : others)
  const options = [correct]
  for (const item of pool) {
    const value = item[field]
    if (options.includes(value)) continue
    options.push(value)
    if (options.length === 4) break
  }
  return shuffle(options)
}

export const QUIZ_LENGTH = 50

export function createCapitalQuiz(all: readonly Country[], count = QUIZ_LENGTH): QuizQuestion[] {
  return shuffle(all)
    .slice(0, Math.min(count, all.length))
    .map((country) => {
      const kind: QuestionKind = Math.random() < 0.5 ? 'capital' : 'country'
      const field = kind === 'capital' ? 'capital' : 'name'
      return {
        id: `${country.id}-${kind}`,
        kind,
        subject: kind === 'capital' ? country.name : country.capital,
        options: pickOptions(country, all, field),
        answer: country[field],
      }
    })
}

export function createShapeQuiz(all: readonly Country[], count = QUIZ_LENGTH): QuizQuestion[] {
  return shuffle(all)
    .slice(0, Math.min(count, all.length))
    .map((country) => ({
      id: country.id,
      kind: 'country',
      subject: country.name,
      options: pickOptions(country, all, 'name'),
      answer: country.name,
    }))
}
