import {
  AIRPORT_TRANSFER,
  DAILY_ALLOWANCE,
  DAY_CAR_HIRE,
  DISH_PRICES,
  FOOD_STEPS,
  GAME_DRIVE_VEHICLE,
  INTENSITY_STEPS,
  NAIVASHA_BOAT,
  NEIGHBOURHOODS,
  PARK_ENTRY,
  SHOPPING_OPTIONS,
  STYLES,
  TRANSPORT_FARES,
  USD_RATE,
} from '../data/nairobi'

const todayIso = () => {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export const DEFAULT_PLAN = {
  startDate: todayIso(),
  days: 4,
  travellers: 2,
  style: 'mid',
  area: 'kilimani',
  food: 2,
  intensity: 2,
  shopping: 8000,
  buffer: 10,
  airport: 1,
  park: 0,
  naivasha: 0,
}

const clamp = (value, min, max, fallback) => {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.min(Math.max(Math.round(number), min), max)
}

const toFlag = (value) => (value === true || value === 1 || value === '1' || value === 'true' ? 1 : 0)

export function normalisePlan(input = {}) {
  const style = STYLES.some((item) => item.id === input.style) ? input.style : DEFAULT_PLAN.style
  const area = NEIGHBOURHOODS.some((item) => item.id === input.area) ? input.area : DEFAULT_PLAN.area
  const shopping = SHOPPING_OPTIONS.includes(Number(input.shopping))
    ? Number(input.shopping)
    : DEFAULT_PLAN.shopping

  return {
    startDate: /^\d{4}-\d{2}-\d{2}$/.test(String(input.startDate))
      ? String(input.startDate)
      : DEFAULT_PLAN.startDate,
    days: clamp(input.days, 1, 30, DEFAULT_PLAN.days),
    travellers: clamp(input.travellers, 1, 12, DEFAULT_PLAN.travellers),
    style,
    area,
    food: clamp(input.food, 0, FOOD_STEPS.length - 1, DEFAULT_PLAN.food),
    intensity: clamp(input.intensity, 0, INTENSITY_STEPS.length - 1, DEFAULT_PLAN.intensity),
    shopping,
    buffer: [0, 10, 15, 20].includes(Number(input.buffer)) ? Number(input.buffer) : DEFAULT_PLAN.buffer,
    airport: toFlag(input.airport),
    park: toFlag(input.park),
    naivasha: toFlag(input.naivasha),
  }
}

function compute(plan) {
  const area = NEIGHBOURHOODS.find((item) => item.id === plan.area)
  const allowance = DAILY_ALLOWANCE[plan.style]
  const nights = Math.max(plan.days - 1, 0)
  const rooms = Math.ceil(plan.travellers / 2)

  const accommodation = plan.style === 'budget'
    ? area.nightly.budget * plan.travellers * nights
    : area.nightly[plan.style] * rooms * nights

  const food = allowance.food * FOOD_STEPS[plan.food].multiplier * area.food * plan.travellers * plan.days
  const transport = allowance.transport * area.transport * plan.travellers * plan.days
  const activities = allowance.activities * INTENSITY_STEPS[plan.intensity].multiplier * plan.travellers * plan.days

  const transfer = AIRPORT_TRANSFER[plan.style]
  const airport = plan.airport
    ? (transfer.basis === 'person' ? transfer.amount * plan.travellers : transfer.amount) * 2
    : 0
  const park = plan.park ? PARK_ENTRY * plan.travellers + GAME_DRIVE_VEHICLE : 0
  const naivasha = plan.naivasha ? DAY_CAR_HIRE + NAIVASHA_BOAT * plan.travellers : 0
  const shopping = plan.shopping * plan.travellers

  const subtotal = accommodation + food + transport + activities + airport + park + naivasha + shopping
  const buffer = subtotal * (plan.buffer / 100)

  return {
    nights,
    rooms,
    accommodation,
    food,
    transport,
    activities,
    airport,
    park,
    naivasha,
    shopping,
    buffer,
    total: Math.round(subtotal + buffer),
  }
}

export function buildBudget(input) {
  const plan = normalisePlan(input)
  const numbers = compute(plan)
  const area = NEIGHBOURHOODS.find((item) => item.id === plan.area)
  const perPerson = numbers.total / plan.travellers
  const perDay = numbers.total / plan.days
  const perPersonPerDay = perPerson / plan.days

  const categories = [
    {
      id: 'accommodation',
      label: 'Accommodation',
      amount: numbers.accommodation,
      detail: numbers.nights
        ? `${numbers.nights} ${numbers.nights === 1 ? 'night' : 'nights'} in ${area.name}, ${plan.style === 'budget' ? 'per bed' : `${numbers.rooms} ${numbers.rooms === 1 ? 'room' : 'rooms'}`}`
        : 'Same-day trip, no overnight stay',
    },
    {
      id: 'food',
      label: 'Food and drink',
      amount: numbers.food,
      detail: `${FOOD_STEPS[plan.food].label} · ${FOOD_STEPS[plan.food].detail}`,
    },
    {
      id: 'transport',
      label: 'Getting around',
      amount: numbers.transport + numbers.airport,
      detail: numbers.airport
        ? 'Local rides plus return airport transfer'
        : 'Local rides only, airport transfer excluded',
    },
    {
      id: 'activities',
      label: 'Activities and entry fees',
      amount: numbers.activities,
      detail: `${INTENSITY_STEPS[plan.intensity].label} days · ${INTENSITY_STEPS[plan.intensity].detail}`,
    },
    {
      id: 'shopping',
      label: 'Shopping and gifts',
      amount: numbers.shopping,
      detail: plan.shopping ? `KES ${plan.shopping.toLocaleString('en-KE')} per person` : 'Nothing set aside',
    },
    {
      id: 'addons',
      label: 'Day trips and extras',
      amount: numbers.park + numbers.naivasha,
      detail: [numbers.park ? 'Nairobi National Park day' : '', numbers.naivasha ? 'Naivasha day trip' : '']
        .filter(Boolean)
        .join(' · ') || 'None selected',
    },
    {
      id: 'buffer',
      label: `Buffer (${plan.buffer}%)`,
      amount: numbers.buffer,
      detail: 'For the fare you did not plan, the beer you did',
    },
  ].filter((item) => item.amount > 0 || item.id === 'shopping')

  const daily = Array.from({ length: plan.days }, (_, index) => {
    const day = index + 1
    const isLast = day === plan.days

    const note = numbers.park && day === Math.min(2, plan.days)
      ? 'Nairobi National Park day'
      : numbers.naivasha && day === Math.min(3, plan.days)
        ? 'Naivasha day trip'
        : numbers.airport && day === 1
          ? 'Arrival and airport transfer'
          : numbers.airport && isLast
            ? 'Departure transfer'
            : ''

    return {
      day,
      stay: isLast ? 0 : numbers.accommodation / Math.max(numbers.nights, 1),
      food: numbers.food / plan.days,
      transport: numbers.transport / plan.days
        + (numbers.airport && (day === 1 || isLast) ? numbers.airport / 2 : 0),
      activities: numbers.activities / plan.days
        + (numbers.park && day === Math.min(2, plan.days) ? numbers.park : 0)
        + (numbers.naivasha && day === Math.min(3, plan.days) ? numbers.naivasha : 0),
      note,
    }
  })

  const styleAlternatives = STYLES
    .filter((item) => item.id !== plan.style)
    .map((item) => ({ name: item.name, total: compute({ ...plan, style: item.id }).total }))

  const areaAlternatives = NEIGHBOURHOODS
    .filter((item) => item.id !== plan.area)
    .map((item) => ({ name: item.name, total: compute({ ...plan, area: item.id }).total }))
    .sort((a, b) => a.total - b.total)

  const affordable = [
    ...DISH_PRICES.map((item) => ({ ...item, kind: 'Eat' })),
    ...TRANSPORT_FARES.map((item) => ({ ...item, kind: 'Ride' })),
  ].filter((item) => item.amount <= perPersonPerDay)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 6)

  return {
    plan,
    area,
    total: numbers.total,
    perPerson,
    perDay,
    perPersonPerDay,
    nights: numbers.nights,
    categories,
    daily,
    affordable,
    styleAlternatives,
    areaAlternatives,
    cheapestArea: areaAlternatives[0],
  }
}

export function planToQuery(plan) {
  return {
    days: String(plan.days),
    travellers: String(plan.travellers),
    style: plan.style,
    area: plan.area,
    food: String(plan.food),
    intensity: String(plan.intensity),
    shopping: String(plan.shopping),
    buffer: String(plan.buffer),
    airport: String(plan.airport),
    park: String(plan.park),
    naivasha: String(plan.naivasha),
  }
}

export const formatKes = (value) =>
  `KES ${Math.round(Number(value) || 0).toLocaleString('en-KE')}`

export const formatUsd = (value) =>
  `≈ $${Math.round((Number(value) || 0) / USD_RATE).toLocaleString('en-US')}`

export function parseIsoDate(value) {
  if (typeof value !== 'string') return null
  const [year, month, day] = value.split('-').map(Number)
  if (!year || !month || !day) return null
  const date = new Date(year, month - 1, day)
  return Number.isNaN(date.getTime()) ? null : date
}

// Trip dates are inclusive: a four-day trip starting on the 22nd ends on the 25th.
export function planDates(plan) {
  const start = parseIsoDate(plan.startDate) || new Date()
  const end = new Date(start)
  end.setDate(end.getDate() + Math.max(Number(plan.days) - 1, 0))
  return { start, end }
}

export const formatShortDate = (date) =>
  date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
