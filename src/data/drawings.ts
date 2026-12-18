import type { DrawingCategory, DrawingLesson } from './drawingTypes'
import { categories } from './drawingTypes'

type Frame = { hint: string; src: string }

const cactusFrames: Frame[] = [
  { hint: 'Горшочек: ободок и донышко', src: 'drawings/cactus/step-1.png' },
  { hint: 'Овальное тело кактуса', src: 'drawings/cactus/step-2.png' },
  { hint: 'Ручки, шляпка и мордочка', src: 'drawings/cactus/step-3.png' },
  { hint: 'Полоски на кактусе', src: 'drawings/cactus/step-6.png' },
  { hint: 'Колючки и сердечко', src: 'drawings/cactus/step-7.png' },
  { hint: 'Раскрась', src: 'drawings/cactus/step-8.png' },
]

function lesson(
  id: string,
  title: string,
  category: DrawingCategory,
  frames: Frame[],
): DrawingLesson {
  return {
    id,
    title,
    category,
    viewBox: '0 0 200 200',
    frames: frames.map((frame) => frame.src),
    steps: frames.map((frame) => ({ hint: frame.hint, shapes: [] })),
  }
}

function steps(id: string, hints: string[]): Frame[] {
  return hints.map((hint, index) => ({
    hint,
    src: `drawings/${id}/step-${index + 1}.png`,
  }))
}

export const drawings: DrawingLesson[] = [
  lesson('cactus', 'Кактус', 'cute', cactusFrames),
  lesson(
    'icecream',
    'Мороженое',
    'cute',
    steps('icecream', [
      'Вафельный рожок',
      'Нижний шарик',
      'Верхний шарик',
      'Вишенка',
      'Глазки и улыбка',
      'Щёчки',
      'Посыпка',
      'Раскрась',
    ]),
  ),
  lesson(
    'cupcake',
    'Кексик',
    'cute',
    steps('cupcake', [
      'Формочка',
      'Крем сверху',
      'Вишенка',
      'Глазки и улыбка',
      'Щёчки',
      'Полоски на формочке',
      'Посыпка',
      'Раскрась',
    ]),
  ),
  lesson(
    'flower',
    'Цветок',
    'cute',
    steps('flower', [
      'Горшочек',
      'Стебель',
      'Два листочка',
      'Лепестки',
      'Серединка',
      'Личико',
      'Щёчки и точки',
      'Раскрась',
    ]),
  ),
  lesson(
    'cat',
    'Котик',
    'animals',
    steps('cat', [
      'Круглая голова',
      'Два уха',
      'Тело',
      'Глазки и носик',
      'Усики',
      'Лапки',
      'Хвостик',
      'Раскрась',
    ]),
  ),
  lesson(
    'bunny',
    'Зайчик',
    'animals',
    steps('bunny', [
      'Круглая голова',
      'Длинные ушки',
      'Тело',
      'Глазки и носик',
      'Щёчки',
      'Лапки',
      'Хвостик',
      'Раскрась',
    ]),
  ),
  lesson(
    'puppy',
    'Щенок',
    'animals',
    steps('puppy', [
      'Голова',
      'Висячие ушки',
      'Глазки и нос',
      'Тело',
      'Лапки',
      'Хвост и ошейник',
      'Раскрась',
    ]),
  ),
  lesson(
    'owl',
    'Сова',
    'animals',
    steps('owl', [
      'Овальное тело',
      'Ушки',
      'Большие глаза',
      'Клюв',
      'Крылья',
      'Пёрышки на животе',
      'Лапки и ветка',
      'Раскрась',
    ]),
  ),
  lesson(
    'frog',
    'Лягушка',
    'animals',
    steps('frog', [
      'Голова',
      'Глаза на макушке',
      'Улыбка',
      'Тело',
      'Передние лапки',
      'Задние лапки',
      'Пятнышки',
      'Раскрась',
    ]),
  ),
  lesson(
    'fish',
    'Рыбка',
    'sea',
    steps('fish', [
      'Овальное тело',
      'Хвостик',
      'Верхний плавник',
      'Нижний плавник, глаз и улыбка',
      'Полоски',
      'Пузырьки',
      'Раскрась',
    ]),
  ),
  lesson(
    'octopus',
    'Осьминог',
    'sea',
    steps('octopus', [
      'Круглая голова',
      'Большие глазки',
      'Улыбка',
      'Два щупальца спереди',
      'Боковые щупальца',
      'Присоски',
      'Щёчки',
      'Раскрась',
    ]),
  ),
  lesson(
    'crab',
    'Краб',
    'sea',
    steps('crab', [
      'Круглый панцирь',
      'Глаза на стебельках',
      'Улыбка',
      'Две клешни',
      'Ножки',
      'Пятнышки',
      'Раскрась',
    ]),
  ),
  lesson(
    'turtle',
    'Черепашка',
    'sea',
    steps('turtle', [
      'Панцирь',
      'Голова',
      'Четыре лапки',
      'Узор на панцире',
      'Глазки и улыбка',
      'Хвостик',
      'Щёчки',
      'Раскрась',
    ]),
  ),
  lesson(
    'whale',
    'Кит',
    'sea',
    steps('whale', [
      'Тело',
      'Хвост',
      'Плавник',
      'Глаз и улыбка',
      'Полоски на животе',
      'Фонтанчик',
      'Волна',
      'Раскрась',
    ]),
  ),
  lesson(
    'house',
    'Домик',
    'houses',
    steps('house', [
      'Стены и крыша',
      'Дверь',
      'Окна',
      'Труба',
      'Дымок',
      'Кусты',
      'Дорожка и деревья',
      'Раскрась',
    ]),
  ),
  lesson(
    'mushroom-house',
    'Гриб-домик',
    'houses',
    steps('mushroom-house', [
      'Шляпка',
      'Ножка',
      'Пятнышки',
      'Дверь',
      'Окошко',
      'Труба и дымок',
      'Трава',
      'Раскрась',
    ]),
  ),
  lesson(
    'castle',
    'Замок',
    'houses',
    steps('castle', [
      'Центральная башня',
      'Боковые башни',
      'Крыши',
      'Флаги',
      'Ворота',
      'Окна',
      'Дорожка',
      'Раскрась',
    ]),
  ),
  lesson(
    'lighthouse',
    'Маяк',
    'houses',
    steps('lighthouse', [
      'Башня',
      'Полоски',
      'Фонарь',
      'Лучи света',
      'Балкон',
      'Дверь и волны',
      'Раскрась',
    ]),
  ),
  lesson(
    'windmill',
    'Мельница',
    'houses',
    steps('windmill', [
      'Домик с крышей',
      'Четыре лопасти',
      'Дверь',
      'Окна',
      'Дорожка',
      'Цветы',
      'Раскрась',
    ]),
  ),
  lesson(
    'treehouse',
    'Домик на дереве',
    'houses',
    steps('treehouse', [
      'Ствол и ветки',
      'Крона',
      'Домик на ветках',
      'Крыша',
      'Окно и дверь',
      'Лесенка',
      'Флажок',
      'Раскрась',
    ]),
  ),
  lesson(
    'hut',
    'Избушка',
    'houses',
    steps('hut', [
      'Бревенчатые стены',
      'Крыша',
      'Дверь',
      'Окно',
      'Труба',
      'Забор',
      'Цветы',
      'Раскрась',
    ]),
  ),
]

export function getDrawing(id: string): DrawingLesson | undefined {
  return drawings.find((item) => item.id === id)
}

export function drawingsByCategory() {
  return categories.map((category) => ({
    category,
    items: drawings.filter((item) => item.category === category),
  }))
}
