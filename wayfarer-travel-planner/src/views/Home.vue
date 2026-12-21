<template>
  <main class="planner-page">
    <header class="topbar">
      <a class="brand" href="/" aria-label="Nairobi Budget home" @click.prevent="router.push('/')">
        <img class="brand-mark" src="../assets/logo.svg" alt="" width="34" height="34" />
        <span class="brand-copy">
          <strong>Nairobi Budget</strong>
          <small>Kenya · 2026 prices</small>
        </span>
      </a>
      <div class="header-actions">
        <nav class="desk-nav" aria-label="Main">
          <router-link to="/" class="desk-nav-link">Plan</router-link>
          <router-link v-if="authReady && !isGuest" to="/chat" class="desk-nav-link">Ask the guide</router-link>
          <router-link to="/profile" class="desk-nav-link">Account</router-link>
        </nav>
        <button v-if="authReady && !isGuest" class="guide-link" type="button" @click="router.push('/chat')">
          Ask our guide
          <van-icon name="arrow" />
        </button>
        <button
          class="theme-toggle"
          type="button"
          :aria-label="isDarkMode ? 'Switch to light appearance' : 'Switch to dark appearance'"
          @click="toggleTheme"
        >
          <svg
            v-if="isDarkMode"
            class="theme-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2m0 15v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2.5 12h2m15 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
          <svg
            v-else
            class="theme-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.2 15.2Z" />
          </svg>
        </button>
      </div>
    </header>

    <div class="intro-col">
      <section class="hero">
        <p class="eyebrow"><span></span>Nairobi, Kenya</p>
        <h1>What a Nairobi trip <em>actually</em> costs</h1>
        <p class="lede">
          Real 2026 prices in shillings — the bed, the matatu, the park fee and the buffer
          you will need. Answer five short questions and we price every day.
        </p>

        <div class="receipt">
          <div class="receipt-head">
            <span>Running total</span>
            <span>{{ dateRange }}</span>
          </div>
          <strong class="receipt-total">{{ formatKes(result.total) }}</strong>
          <span class="receipt-usd">{{ formatUsd(result.total) }} at a reference rate</span>
          <dl class="receipt-facts">
            <div>
              <dt>Per person</dt>
              <dd>{{ formatKes(result.perPerson) }}</dd>
            </div>
            <div>
              <dt>Per day</dt>
              <dd>{{ formatKes(result.perDay) }}</dd>
            </div>
            <div>
              <dt>Nights</dt>
              <dd>{{ result.nights }}</dd>
            </div>
          </dl>
        </div>

        <div v-if="authReady && isGuest" class="guest-note">
          <p><strong>Preview only.</strong> A sample plan — create an account to change the answers and open the full budget.</p>
          <button type="button" @click="router.push('/signup')">Create account</button>
        </div>
      </section>
    </div>

    <fieldset class="plan-lock" :disabled="!authReady || isGuest">
      <section class="ask-card" aria-labelledby="ask-title">
        <template v-if="!finished">
          <div class="ask-progress" aria-hidden="true">
            <span
              v-for="(title, index) in STEP_TITLES"
              :key="title"
              :class="{ done: index < stepIndex, current: index === stepIndex }"
            ></span>
          </div>
          <p class="ask-count">Question {{ stepIndex + 1 }} of {{ TOTAL_STEPS }}</p>
          <h2 id="ask-title">{{ STEP_TITLES[stepIndex] }}</h2>
          <p class="ask-hint">{{ STEP_HINTS[stepIndex] }}</p>

          <div v-if="stepIndex === 0" class="ask-body">
            <label class="date-field">
              <span>Arrival date</span>
              <input v-model="plan.startDate" type="date" :min="todayIso" />
            </label>
            <div class="counter-row">
              <div class="counter">
                <span class="counter-label">Days in Nairobi</span>
                <div class="counter-control">
                  <button type="button" aria-label="One day fewer" @click="bump('days', -1)">−</button>
                  <output>{{ plan.days }}</output>
                  <button type="button" aria-label="One day more" @click="bump('days', 1)">+</button>
                </div>
              </div>
              <div class="counter">
                <span class="counter-label">Travellers</span>
                <div class="counter-control">
                  <button type="button" aria-label="One traveller fewer" @click="bump('travellers', -1)">−</button>
                  <output>{{ plan.travellers }}</output>
                  <button type="button" aria-label="One traveller more" @click="bump('travellers', 1)">+</button>
                </div>
              </div>
            </div>
            <p class="ask-foot">{{ dateRange }} · {{ result.nights }} nights</p>
          </div>

          <div v-else-if="stepIndex === 1" class="ask-body">
            <button
              v-for="style in STYLES"
              :key="style.id"
              type="button"
              class="choice-row"
              :class="{ selected: plan.style === style.id }"
              :aria-pressed="plan.style === style.id"
              @click="plan.style = style.id"
            >
              <span class="choice-dot" aria-hidden="true"></span>
              <span class="choice-main">
                <strong>{{ style.name }}</strong>
                <small>{{ style.tagline }}</small>
              </span>
              <span class="choice-price">
                {{ formatKes(nightlyRate(style.id)) }}
                <i>{{ style.id === 'budget' ? 'per bed' : 'per room' }}</i>
              </span>
            </button>
          </div>

          <div v-else-if="stepIndex === 2" class="ask-body">
            <div class="area-grid">
              <button
                v-for="area in NEIGHBOURHOODS"
                :key="area.id"
                type="button"
                class="area-tile"
                :class="{ selected: plan.area === area.id }"
                :aria-pressed="plan.area === area.id"
                @click="plan.area = area.id"
              >
                <span class="area-name">{{ area.name }}</span>
                <span class="area-price">{{ formatKes(area.nightly[plan.style]) }}</span>
              </button>
            </div>
            <p class="area-blurb">{{ selectedArea.blurb }}</p>
          </div>

          <div v-else-if="stepIndex === 3" class="ask-body">
            <div class="slider-block">
              <div class="slider-head">
                <strong>{{ FOOD_STEPS[plan.food].label }}</strong>
                <span>{{ FOOD_STEPS[plan.food].detail }}</span>
              </div>
              <input
                v-model.number="plan.food"
                class="range"
                type="range"
                min="0"
                :max="FOOD_STEPS.length - 1"
                step="1"
                aria-label="Food style"
              />
              <div class="range-scale" aria-hidden="true">
                <span>{{ FOOD_STEPS[0].label }}</span>
                <span>{{ FOOD_STEPS[FOOD_STEPS.length - 1].label }}</span>
              </div>
            </div>

            <div class="slider-block">
              <div class="slider-head">
                <strong>{{ INTENSITY_STEPS[plan.intensity].label }}</strong>
                <span>{{ INTENSITY_STEPS[plan.intensity].detail }}</span>
              </div>
              <input
                v-model.number="plan.intensity"
                class="range"
                type="range"
                min="0"
                :max="INTENSITY_STEPS.length - 1"
                step="1"
                aria-label="Activity pace"
              />
              <div class="range-scale" aria-hidden="true">
                <span>{{ INTENSITY_STEPS[0].label }}</span>
                <span>{{ INTENSITY_STEPS[INTENSITY_STEPS.length - 1].label }}</span>
              </div>
            </div>
          </div>

          <div v-else class="ask-body">
            <div class="chip-block">
              <span class="chip-label">Shopping and gifts, per person</span>
              <div class="chip-row">
                <button
                  v-for="option in SHOPPING_OPTIONS"
                  :key="option"
                  type="button"
                  class="chip"
                  :class="{ selected: plan.shopping === option }"
                  :aria-pressed="plan.shopping === option"
                  @click="plan.shopping = option"
                >
                  {{ option ? formatKes(option) : 'None' }}
                </button>
              </div>
            </div>

            <div class="chip-block">
              <span class="chip-label">Safety buffer</span>
              <div class="chip-row">
                <button
                  v-for="option in BUFFER_OPTIONS"
                  :key="option"
                  type="button"
                  class="chip"
                  :class="{ selected: plan.buffer === option }"
                  :aria-pressed="plan.buffer === option"
                  @click="plan.buffer = option"
                >
                  {{ option }}%
                </button>
              </div>
            </div>

            <div class="toggle-block">
              <button
                v-for="extra in EXTRAS"
                :key="extra.id"
                type="button"
                class="toggle-row"
                role="switch"
                :aria-checked="Boolean(plan[extra.id])"
                @click="plan[extra.id] = plan[extra.id] ? 0 : 1"
              >
                <span class="toggle-copy">
                  <strong>{{ extra.label }}</strong>
                  <small>{{ extra.detail }}</small>
                </span>
                <span class="toggle-price">{{ extra.price }}</span>
                <span class="toggle-switch" :class="{ on: plan[extra.id] }" aria-hidden="true">
                  <span></span>
                </span>
              </button>
            </div>
          </div>

          <div class="ask-nav">
            <button class="link-back" type="button" :disabled="stepIndex === 0" @click="stepIndex -= 1">
              Back
            </button>
            <button class="ask-next" type="button" @click="nextStep">
              {{ stepIndex === TOTAL_STEPS - 1 ? 'See my plan' : 'Continue' }}
              <van-icon name="arrow" />
            </button>
          </div>
        </template>

        <template v-else>
          <p class="ask-count">Your brief</p>
          <h2 id="ask-title">Ready when you are</h2>
          <p class="ask-hint">Everything below can be changed — the total follows instantly.</p>
          <dl class="brief-rows">
            <div v-for="row in briefRows" :key="row.label">
              <dt>{{ row.label }}</dt>
              <dd>{{ row.value }}</dd>
            </div>
          </dl>
          <div class="ask-nav">
            <button class="link-back" type="button" @click="startOver">Change answers</button>
            <button class="ask-next" type="button" @click="isGuest ? router.push('/signup') : goToBudget()">
              {{ isGuest ? 'Create an account' : 'Full budget' }}
              <van-icon name="arrow" />
            </button>
          </div>
        </template>
      </section>

      <section class="templates" aria-labelledby="templates-title">
        <div class="slim-heading">
          <h2 id="templates-title">Or start from a familiar trip</h2>
        </div>
        <div class="chip-row">
          <button
            v-for="template in TRIP_TEMPLATES"
            :key="template.id"
            type="button"
            class="chip template-chip"
            @click="applyTemplate(template)"
          >
            {{ template.label }}
            <small>{{ template.days }} days · {{ styleName(template.style) }}</small>
          </button>
        </div>
      </section>
    </fieldset>

    <TripCalendar v-if="showCalendar" class="calendar-slot" :plan="plan" :result="result" />

    <section v-if="showCalendar" class="money-card" aria-labelledby="money-title">
      <div class="slim-heading">
        <h2 id="money-title">Where the money goes</h2>
        <span>{{ formatKes(result.total) }}</span>
      </div>
      <div class="money-bar" aria-hidden="true">
        <span v-for="segment in segments" :key="segment.id" :style="{ width: `${segment.pct}%`, background: segment.color }"></span>
      </div>
      <ul class="money-rows">
        <li v-for="segment in segments" :key="segment.id">
          <i :style="{ background: segment.color }" aria-hidden="true"></i>
          <span>{{ segment.label }}</span>
          <b>{{ formatKes(segment.amount) }}</b>
        </li>
      </ul>
    </section>

    <div class="cta-bar">
      <div class="cta-copy">
        <small>{{ plan.days }} days · {{ plan.travellers }} {{ plan.travellers === 1 ? 'traveller' : 'travellers' }}</small>
        <strong>{{ formatKes(result.total) }}</strong>
      </div>
      <button class="cta-button" type="button" @click="isGuest ? router.push('/signup') : goToBudget()">
        {{ isGuest ? 'Create an account' : 'See the full budget' }}
        <van-icon :name="isGuest ? 'user-o' : 'arrow'" />
      </button>
    </div>

    <p class="price-note">{{ PRICE_NOTE }}</p>
  </main>
</template>

<script setup>
import { computed, onUnmounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'
import {
  AIRPORT_TRANSFER,
  BUFFER_OPTIONS,
  DAY_CAR_HIRE,
  FOOD_STEPS,
  GAME_DRIVE_VEHICLE,
  INTENSITY_STEPS,
  NAIVASHA_BOAT,
  NEIGHBOURHOODS,
  PARK_ENTRY,
  PRICE_NOTE,
  SHOPPING_OPTIONS,
  STYLES,
  TRIP_TEMPLATES,
} from '../data/nairobi'
import {
  DEFAULT_PLAN,
  buildBudget,
  formatKes,
  formatShortDate,
  formatUsd,
  normalisePlan,
  planDates,
  planToQuery,
} from '../utils/budget'
import { setTheme, theme } from '../i18n'
import TripCalendar from '../components/TripCalendar.vue'

const router = useRouter()

// Guests see a locked sample plan; the controls unlock once an account exists.
const authReady = ref(false)
const isGuest = ref(true)
const stopAuthWatch = onAuthStateChanged(auth, (user) => {
  isGuest.value = !user
  authReady.value = true
})
onUnmounted(stopAuthWatch)

const storedPlan = typeof localStorage !== 'undefined' ? localStorage.getItem('nairobi-plan') : null
let initial = DEFAULT_PLAN
try {
  if (storedPlan) initial = normalisePlan(JSON.parse(storedPlan))
} catch {
  initial = DEFAULT_PLAN
}

const plan = reactive({ ...initial })
const result = computed(() => buildBudget(plan))
const selectedArea = computed(
  () => NEIGHBOURHOODS.find((item) => item.id === plan.area) || NEIGHBOURHOODS[0]
)

const TOTAL_STEPS = 5
const STEP_TITLES = [
  'When are you coming?',
  'How do you like to travel?',
  'Where will you sleep?',
  'How you eat and move',
  'Anything extra?',
]
const STEP_HINTS = [
  'Your arrival date sets the calendar. Days includes the day you land.',
  'Comfort level decides the room, the ride and the plate.',
  'Somewhere close to what you came for, and cheap to get home from at night.',
  'Street food to fine dining, slow days to packed ones.',
  'Gifts, a buffer for surprises, and the big day trips.',
]

const stepIndex = ref(0)
const finished = ref(Boolean(storedPlan))
const showCalendar = computed(() => finished.value || isGuest.value)
const todayIso = new Date().toISOString().slice(0, 10)

const nextStep = () => {
  if (stepIndex.value < TOTAL_STEPS - 1) stepIndex.value += 1
  else finished.value = true
}

const startOver = () => {
  finished.value = false
  stepIndex.value = 0
}

const dateRange = computed(() => {
  const { start, end } = planDates(plan)
  if (plan.days === 1) return formatShortDate(start)
  return `${formatShortDate(start)} → ${formatShortDate(end)}`
})

const briefRows = computed(() => [
  { label: 'Dates', value: dateRange.value },
  { label: 'Party', value: `${plan.travellers} ${plan.travellers === 1 ? 'traveller' : 'travellers'}` },
  { label: 'Style', value: styleName(plan.style) },
  { label: 'Staying in', value: selectedArea.value.name },
  { label: 'Eating', value: FOOD_STEPS[plan.food].label },
  { label: 'Pace', value: INTENSITY_STEPS[plan.intensity].label },
])

const SEGMENT_COLORS = {
  accommodation: '#2f6b4b',
  food: '#c2683a',
  transport: '#c58f3f',
  activities: '#7d9a76',
  shopping: '#9b7a5f',
  addons: '#4a6b5a',
  buffer: '#b9a894',
}

const segments = computed(() => {
  const rows = result.value.categories.filter((item) => item.amount > 0)
  const total = rows.reduce((sum, item) => sum + item.amount, 0) || 1
  return rows.map((item) => ({
    id: item.id,
    label: item.label,
    amount: item.amount,
    pct: (item.amount / total) * 100,
    color: SEGMENT_COLORS[item.id] || '#9b7a5f',
  }))
})

const EXTRAS = computed(() => {
  const transfer = AIRPORT_TRANSFER[plan.style]
  const airport = (transfer.basis === 'person' ? transfer.amount * plan.travellers : transfer.amount) * 2

  return [
    {
      id: 'airport',
      label: 'Airport transfers',
      detail: 'Return JKIA transfer for the whole party',
      price: formatKes(airport),
    },
    {
      id: 'park',
      label: 'Nairobi National Park day',
      detail: 'Park entry plus a game-drive vehicle',
      price: formatKes(PARK_ENTRY * plan.travellers + GAME_DRIVE_VEHICLE),
    },
    {
      id: 'naivasha',
      label: 'Naivasha day trip',
      detail: 'Car with driver, boat ride, full day out',
      price: formatKes(DAY_CAR_HIRE + NAIVASHA_BOAT * plan.travellers),
    },
  ]
})

const isDarkMode = computed(
  () => theme.value === 'dark' ||
    (theme.value === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
)

const toggleTheme = () => setTheme(isDarkMode.value ? 'light' : 'dark')
const styleName = (id) => STYLES.find((item) => item.id === id)?.name || id
const nightlyRate = (styleId) => selectedArea.value.nightly[styleId]

const bump = (field, delta) => {
  const limits = field === 'days' ? [1, 30] : [1, 12]
  plan[field] = Math.min(Math.max(plan[field] + delta, limits[0]), limits[1])
}

const applyTemplate = (template) => {
  Object.assign(plan, {
    days: template.days,
    travellers: template.travellers,
    style: template.style,
    area: template.area,
  })
}

const goToBudget = () => {
  router.push({ name: 'budget', query: planToQuery(normalisePlan(plan)) })
}

watch(plan, (value) => {
  try {
    localStorage.setItem('nairobi-plan', JSON.stringify(value))
  } catch {
    // Storage may be unavailable in private mode; the plan still works in memory.
  }
}, { deep: true })
</script>

<style scoped>
.planner-page {
  min-height: 100vh;
  padding: 0 20px 200px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 0 16px;
  border-bottom: 1px solid var(--color-line);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: inherit;
  text-decoration: none;
}

.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 6px;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-copy strong {
  font-family: var(--font-display);
  font-size: 17px;
  letter-spacing: -0.01em;
}

.brand-copy small {
  color: var(--color-muted);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.guide-link {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 10px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--color-green);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.theme-toggle {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border: 1px solid var(--color-line);
  border-radius: 50%;
  background: transparent;
  color: var(--color-ink);
  cursor: pointer;
}

.theme-icon {
  width: 16px;
  height: 16px;
}

.hero {
  padding: 30px 0 0;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--color-clay);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.eyebrow span {
  width: 26px;
  height: 1px;
  background: currentColor;
}

.hero h1 {
  margin: 16px 0 0;
  font-family: var(--font-display);
  font-size: clamp(34px, 9vw, 46px);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.03;
  text-wrap: balance;
}

.hero h1 em {
  color: var(--color-green);
  font-style: italic;
}

.lede {
  max-width: 42ch;
  margin: 14px 0 0;
  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.receipt {
  margin-top: 26px;
  padding: 20px;
  border: 1px solid var(--color-line);
  border-radius: 3px;
  background: var(--color-card);
}

.receipt-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: var(--color-clay);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.receipt-total {
  display: block;
  margin-top: 12px;
  font-family: var(--font-display);
  font-size: clamp(36px, 10vw, 46px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.receipt-usd {
  display: block;
  margin-top: 6px;
  color: var(--color-muted);
  font-size: 12.5px;
}

.receipt-facts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 18px 0 0;
  padding-top: 14px;
  border-top: 1px dashed var(--color-line);
}

.receipt-facts dt {
  color: var(--color-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.receipt-facts dd {
  margin: 4px 0 0;
  font-family: var(--font-display);
  font-size: 17px;
  font-variant-numeric: tabular-nums;
}

.guest-note {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 18px;
  padding: 12px 0 12px 14px;
  border-left: 2px solid var(--color-clay);
}

.guest-note p {
  flex: 1;
  margin: 0;
  color: var(--color-muted);
  font-size: 12px;
  line-height: 1.5;
}

.guest-note strong {
  color: var(--color-ink);
}

.guest-note button {
  flex: 0 0 auto;
  padding: 8px 12px;
  border: 1px solid var(--color-green);
  border-radius: 3px;
  background: transparent;
  color: var(--color-green);
  font: inherit;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
}

.plan-lock {
  display: block;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.plan-lock[disabled] button:disabled,
.plan-lock[disabled] input:disabled,
.plan-lock[disabled] select:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.ask-card {
  margin-top: 24px;
  padding: 24px 20px;
  border: 1px solid var(--color-line);
  border-radius: 3px;
  background: var(--color-card);
}

.ask-progress {
  display: flex;
  gap: 5px;
}

.ask-progress span {
  height: 2px;
  flex: 1;
  background: var(--color-line);
}

.ask-progress span.done {
  background: var(--color-green);
}

.ask-progress span.current {
  background: var(--color-clay);
}

.ask-count {
  margin: 18px 0 0;
  color: var(--color-clay);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ask-card h2 {
  margin: 8px 0 0;
  font-family: var(--font-display);
  font-size: clamp(25px, 6.5vw, 30px);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.ask-hint {
  margin: 8px 0 0;
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.55;
}

.ask-body {
  display: grid;
  gap: 16px;
  margin-top: 22px;
}

.ask-foot {
  margin: 0;
  color: var(--color-green);
  font-size: 12px;
  font-weight: 600;
}

.date-field {
  display: grid;
  gap: 6px;
}

.date-field span,
.chip-label,
.counter-label {
  color: var(--color-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.date-field input {
  width: 100%;
  padding: 12px 13px;
  border: 1px solid var(--color-line);
  border-radius: 3px;
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
}

.counter-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.counter {
  display: grid;
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid var(--color-line);
}

.counter-control {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.counter-control button {
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-line);
  border-radius: 50%;
  background: transparent;
  color: var(--color-ink);
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}

.counter-control output {
  font-family: var(--font-display);
  font-size: 26px;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.choice-row {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 14px 0;
  border: 0;
  border-top: 1px solid var(--color-line);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.choice-row:last-of-type {
  border-bottom: 1px solid var(--color-line);
}

.choice-dot {
  width: 13px;
  height: 13px;
  flex: 0 0 auto;
  border: 1px solid var(--color-line);
  border-radius: 50%;
}

.choice-row.selected .choice-dot {
  border-color: var(--color-green);
  background: var(--color-green);
  box-shadow: inset 0 0 0 2px var(--color-card);
}

.choice-main {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.choice-main strong {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
}

.choice-row.selected .choice-main strong {
  color: var(--color-green);
}

.choice-main small {
  color: var(--color-muted);
  font-size: 12px;
}

.choice-price {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: flex-end;
  font-size: 12.5px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.choice-price i {
  color: var(--color-muted);
  font-size: 10px;
  font-style: normal;
  font-weight: 500;
}

.area-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.area-tile {
  display: grid;
  gap: 3px;
  padding: 12px;
  border: 1px solid var(--color-line);
  border-radius: 3px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.area-tile.selected {
  border-color: var(--color-green);
  background: var(--color-green-soft);
}

.area-name {
  font-size: 13px;
  font-weight: 650;
}

.area-price {
  color: var(--color-muted);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

.area-blurb {
  margin: 0;
  color: var(--color-muted);
  font-size: 12.5px;
  line-height: 1.5;
}

.slider-block {
  display: grid;
  gap: 4px;
  padding-top: 14px;
  border-top: 1px solid var(--color-line);
}

.slider-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.slider-head strong {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
}

.slider-head span {
  color: var(--color-muted);
  font-size: 11.5px;
  text-align: end;
}

.range {
  width: 100%;
  height: 32px;
  margin: 0;
  accent-color: var(--color-green);
  background: transparent;
  cursor: pointer;
}

.range-scale {
  display: flex;
  justify-content: space-between;
  color: var(--color-muted);
  font-size: 10.5px;
}

.chip-block {
  display: grid;
  gap: 8px;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 8px 13px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.chip.selected {
  border-color: var(--color-green);
  background: var(--color-green);
  color: var(--color-on-green);
}

.toggle-block {
  border-top: 1px solid var(--color-line);
}

.toggle-row {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 13px 0;
  border: 0;
  border-bottom: 1px solid var(--color-line);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.toggle-copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}

.toggle-copy strong {
  font-size: 13.5px;
  font-weight: 650;
}

.toggle-copy small {
  color: var(--color-muted);
  font-size: 11.5px;
}

.toggle-price {
  color: var(--color-muted);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.toggle-switch {
  display: flex;
  width: 38px;
  height: 22px;
  flex: 0 0 auto;
  align-items: center;
  padding: 2px;
  border-radius: 999px;
  background: var(--color-switch-off);
}

.toggle-switch span {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-card);
  transition: transform 180ms ease;
}

.toggle-switch.on {
  background: var(--color-green);
}

.toggle-switch.on span {
  transform: translateX(16px);
}

.ask-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 24px;
}

.link-back {
  padding: 10px 0;
  border: 0;
  background: transparent;
  color: var(--color-muted);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.link-back:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.ask-next {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 13px 20px;
  border: 0;
  border-radius: 3px;
  background: var(--color-green);
  color: var(--color-on-green);
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.01em;
  cursor: pointer;
}

.brief-rows {
  margin: 20px 0 0;
}

.brief-rows div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 14px;
  padding: 11px 0;
  border-top: 1px solid var(--color-line);
}

.brief-rows div:last-child {
  border-bottom: 1px solid var(--color-line);
}

.brief-rows dt {
  color: var(--color-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.brief-rows dd {
  margin: 0;
  font-size: 13.5px;
  font-weight: 650;
  text-align: right;
}

.templates {
  margin-top: 24px;
}

.slim-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.slim-heading h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.slim-heading span {
  color: var(--color-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.template-chip {
  display: grid;
  gap: 2px;
  padding: 10px 14px;
  border-radius: 3px;
  text-align: start;
}

.template-chip small {
  color: var(--color-muted);
  font-size: 10.5px;
  font-weight: 500;
}

.money-card {
  margin-top: 24px;
  padding: 22px 20px;
  border: 1px solid var(--color-line);
  border-radius: 3px;
  background: var(--color-card);
}

.money-bar {
  display: flex;
  height: 10px;
  margin: 16px 0 0;
  overflow: hidden;
  border-radius: 2px;
}

.money-bar span {
  height: 100%;
}

.money-rows {
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
}

.money-rows li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 0;
  border-top: 1px solid var(--color-line);
  font-size: 12.5px;
}

.money-rows i {
  width: 9px;
  height: 9px;
  flex: 0 0 auto;
  border-radius: 1px;
}

.money-rows span {
  flex: 1;
  color: var(--color-muted);
}

.money-rows b {
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.cta-bar {
  position: fixed;
  z-index: 18;
  inset-inline: 0;
  bottom: calc(64px + env(safe-area-inset-bottom));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 20px;
  border-top: 1px solid var(--color-line);
  background: var(--color-card);
}

.cta-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
}

.cta-copy small {
  color: var(--color-muted);
  font-size: 11px;
}

.cta-copy strong {
  font-family: var(--font-display);
  font-size: 20px;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.cta-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 13px 18px;
  border: 0;
  border-radius: 3px;
  background: var(--color-green);
  color: var(--color-on-green);
  font-size: 13.5px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

.price-note {
  margin: 28px 0 0;
  color: var(--color-muted);
  font-size: 11.5px;
  line-height: 1.55;
  text-align: center;
}

@media (min-width: 640px) {
  .area-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .planner-page {
    display: grid;
    grid-template-columns: minmax(320px, 400px) minmax(0, 1fr);
    grid-template-areas:
      "topbar   topbar"
      "intro    plan"
      "intro    calendar"
      "intro    money"
      "intro    cta"
      "note     note";
    column-gap: 56px;
    align-items: start;
    max-width: 1180px;
    margin: 0 auto;
    padding: 0 40px 72px;
  }

  .topbar {
    grid-area: topbar;
    padding: 26px 0 18px;
  }

  .guide-link {
    display: none;
  }

  .intro-col {
    position: sticky;
    top: 24px;
    grid-area: intro;
  }

  .hero {
    padding: 44px 0 0;
  }

  .hero h1 {
    font-size: 44px;
  }

  .plan-lock {
    grid-area: plan;
    margin-top: 44px;
  }

  .ask-card {
    padding: 30px 28px;
  }

  .calendar-slot {
    grid-area: calendar;
  }

  .money-card {
    grid-area: money;
  }

  .price-note {
    grid-area: note;
    margin-top: 40px;
  }

  .cta-bar {
    position: static;
    grid-area: cta;
    width: 100%;
    max-width: none;
    margin: 24px 0 0;
    padding: 16px 18px;
    border: 1px solid var(--color-line);
    border-radius: 3px;
  }

  .cta-button {
    padding: 14px 20px;
  }
}
</style>
