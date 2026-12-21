<template>
  <section class="calendar-card" aria-labelledby="calendar-title">
    <div class="calendar-head">
      <div>
        <div class="section-kicker">Day by day</div>
        <h2 id="calendar-title">{{ monthLabel }}</h2>
        <p class="calendar-range">{{ rangeLabel }}</p>
      </div>
      <div class="calendar-nav">
        <button type="button" aria-label="Previous month" @click="shiftMonth(-1)">
          <van-icon name="arrow-left" />
        </button>
        <button type="button" aria-label="Next month" @click="shiftMonth(1)">
          <van-icon name="arrow" />
        </button>
      </div>
    </div>

    <div class="weekday-row" aria-hidden="true">
      <span v-for="(label, index) in WEEKDAYS" :key="index">{{ label }}</span>
    </div>

    <div class="month-grid">
      <template v-for="(cell, index) in cells" :key="index">
        <button
          v-if="cell && cell.tripDay"
          type="button"
          class="day-cell in-trip"
          :class="{ selected: cell.tripDay.day === selectedDay, today: cell.isToday }"
          :aria-label="`Day ${cell.tripDay.day}, ${cell.tripDay.title}`"
          @click="selectedDay = cell.tripDay.day"
        >
          <span class="day-number">{{ cell.date.getDate() }}</span>
          <span class="day-tag" aria-hidden="true">Day {{ cell.tripDay.day }}</span>
        </button>
        <span v-else-if="cell" class="day-cell" :class="{ today: cell.isToday }">
          <span class="day-number">{{ cell.date.getDate() }}</span>
        </span>
        <span v-else class="day-cell empty"></span>
      </template>
    </div>

    <article class="day-detail">
      <div class="detail-head">
        <span class="detail-day">Day {{ activeDay.day }} of {{ plan.days }}</span>
        <span class="detail-date">{{ formatShortDate(activeDay.date) }}</span>
      </div>
      <h3>{{ activeDay.title }}</h3>
      <p>{{ activeDay.detail }}</p>
      <div class="detail-foot">
        <span class="detail-cost">{{ formatKes(activeDay.cost) }}</span>
        <span class="detail-note">for {{ plan.travellers }} {{ plan.travellers === 1 ? 'traveller' : 'travellers' }}</span>
      </div>
    </article>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { NEIGHBOURHOODS } from '../data/nairobi'
import { formatKes, formatShortDate, planDates } from '../utils/budget'

const props = defineProps({
  plan: { type: Object, required: true },
  result: { type: Object, required: true },
})

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

const areaName = computed(
  () => NEIGHBOURHOODS.find((item) => item.id === props.plan.area)?.name || 'Nairobi'
)

const ideas = [
  { title: 'City centre and KICC rooftop', detail: 'Walk the CBD, ride up the KICC tower for the view, eat at a kibanda.' },
  { title: 'Market day', detail: 'Maasai Market for crafts, then the Nairobi National Museum.' },
  { title: 'Karen and Langata', detail: 'Sheldrick elephant orphanage in the morning, Giraffe Centre after.' },
  { title: 'Karura Forest', detail: 'Waterfall walk, bike hire and a slow lunch in the shade.' },
  { title: 'Bomas of Kenya', detail: 'Afternoon dance show, then nyama choma on the way home.' },
  { title: 'Ngong Hills', detail: 'Half-day ridge walk with a driver, back before dark.' },
  { title: 'Slow day', detail: 'Café strip, laundry, repack and an early night.' },
]

const describeDay = (day, total) => {
  if (day === 1) {
    return {
      title: 'Arrival and first look',
      detail: `Land at JKIA, transfer into ${areaName.value}, then an easy dinner within walking distance.`,
    }
  }
  if (props.plan.park && day === Math.min(2, total)) {
    return {
      title: 'Nairobi National Park',
      detail: 'Early game drive south of the city, back in time for a late lunch.',
    }
  }
  if (props.plan.naivasha && day === Math.min(3, total)) {
    return {
      title: 'Naivasha day trip',
      detail: 'Car and driver out to the lake, then a boat ride among the hippos.',
    }
  }
  if (day === total) {
    return {
      title: 'Last morning and departure',
      detail: `Check out of ${areaName.value}, one last chai, then the transfer back to JKIA.`,
    }
  }
  const idea = ideas[(day - 2) % ideas.length]
  if (props.plan.intensity <= 1 && day % 2 === 0) {
    return { title: 'Slow day', detail: 'One outing, a long lunch, and the rest of the day to yourself.' }
  }
  return idea
}

const dayPlans = computed(() => {
  const { start } = planDates(props.plan)
  return props.result.daily.map((entry) => {
    const date = new Date(start)
    date.setDate(date.getDate() + entry.day - 1)
    const plan = describeDay(entry.day, props.plan.days)
    return {
      day: entry.day,
      date,
      title: plan.title,
      detail: plan.detail,
      cost: entry.stay + entry.food + entry.transport + entry.activities,
    }
  })
})

const monthCursor = ref(new Date())
const selectedDay = ref(1)

watch(
  () => props.plan.startDate,
  () => {
    const { start } = planDates(props.plan)
    monthCursor.value = new Date(start.getFullYear(), start.getMonth(), 1)
  },
  { immediate: true }
)

watch(
  () => props.plan.days,
  () => {
    if (selectedDay.value > props.plan.days) selectedDay.value = props.plan.days
  }
)

const activeDay = computed(
  () => dayPlans.value.find((item) => item.day === selectedDay.value) || dayPlans.value[0]
)

const monthLabel = computed(() =>
  monthCursor.value.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
)

const rangeLabel = computed(() => {
  const { start, end } = planDates(props.plan)
  if (props.plan.days === 1) return `One day, ${formatShortDate(start)}`
  return `${formatShortDate(start)} → ${formatShortDate(end)}`
})

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

const cells = computed(() => {
  const cursor = monthCursor.value
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
  const offset = (first.getDay() + 6) % 7
  const total = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate()
  const now = new Date()
  const list = Array.from({ length: offset }, () => null)

  for (let day = 1; day <= total; day += 1) {
    const date = new Date(cursor.getFullYear(), cursor.getMonth(), day)
    list.push({
      date,
      isToday: sameDay(date, now),
      tripDay: dayPlans.value.find((item) => sameDay(item.date, date)) || null,
    })
  }

  return list
})

const shiftMonth = (delta) => {
  monthCursor.value = new Date(
    monthCursor.value.getFullYear(),
    monthCursor.value.getMonth() + delta,
    1
  )
}
</script>

<style scoped>
.calendar-card {
  margin-top: 24px;
  padding: 22px 20px;
  border: 1px solid var(--color-line);
  border-radius: 3px;
  background: var(--color-card);
}

.calendar-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.section-kicker {
  color: var(--color-clay);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.calendar-head h2 {
  margin: 6px 0 0;
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.calendar-range {
  margin: 4px 0 0;
  color: var(--color-muted);
  font-size: 12px;
}

.calendar-nav {
  display: flex;
  gap: 6px;
}

.calendar-nav button {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border: 1px solid var(--color-line);
  border-radius: 50%;
  background: transparent;
  color: var(--color-ink);
  cursor: pointer;
}

.weekday-row,
.month-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 2px;
}

.weekday-row {
  margin-top: 18px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--color-line);
  color: var(--color-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-align: center;
}

.month-grid {
  margin-top: 6px;
}

.day-cell {
  display: flex;
  min-height: 46px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 2px;
  border: 1px solid transparent;
  border-radius: 2px;
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.day-cell.empty {
  visibility: hidden;
}

.day-cell.today .day-number {
  color: var(--color-clay);
  font-weight: 700;
}

.day-cell.in-trip {
  background: var(--color-green-soft);
  color: var(--color-green);
  font-weight: 650;
  cursor: pointer;
}

.day-cell.in-trip.selected {
  background: var(--color-green);
  color: var(--color-on-green);
}

.day-tag {
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.75;
}

.day-detail {
  margin-top: 16px;
  padding-left: 14px;
  border-left: 2px solid var(--color-green);
}

.detail-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  color: var(--color-clay);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.day-detail h3 {
  margin: 6px 0 0;
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.day-detail p {
  margin: 4px 0 0;
  color: var(--color-muted);
  font-size: 12.5px;
  line-height: 1.55;
}

.detail-foot {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-top: 10px;
}

.detail-cost {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.detail-note {
  color: var(--color-muted);
  font-size: 11.5px;
}

@media (min-width: 960px) {
  .calendar-card {
    padding: 26px;
  }

  .calendar-head h2 {
    font-size: 27px;
  }

  .day-cell {
    min-height: 54px;
  }

  .day-tag {
    font-size: 9px;
  }
}
</style>
