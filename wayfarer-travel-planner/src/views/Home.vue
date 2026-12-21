<template>
  <main class="planner-page">
    <header class="topbar">
      <a class="brand" href="/" aria-label="Nairobi Budget home" @click.prevent="router.push('/')">
        <img class="brand-mark" src="../assets/logo.svg" alt="" width="38" height="38" />
        <span class="brand-copy">
          <strong>Nairobi Budget</strong>
          <small>Kenya</small>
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
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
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
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.2 15.2Z" />
          </svg>
        </button>
      </div>
    </header>

    <div class="intro-col">
    <section class="hero" aria-labelledby="hero-title">
      <div class="eyebrow"><span class="eyebrow-line"></span> Nairobi · Kenya</div>
      <h1 id="hero-title">Know what your<br /><span>Nairobi trip costs</span></h1>
      <p>
        Set your nights, your travel style and where you sleep. Wayfarer prices the whole trip in
        Kenyan shillings — beds, meals, matatus, park fees and the buffer you will need.
      </p>

      <div class="estimate-card" aria-live="polite">
        <div class="estimate-main">
          <span class="estimate-label">Running total</span>
          <strong>{{ formatKes(result.total) }}</strong>
          <span class="estimate-usd">{{ formatUsd(result.total) }} at a reference rate</span>
        </div>
        <dl class="estimate-facts">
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
    </section>

    <div v-if="authReady && isGuest" class="guest-banner">
      <div class="guest-banner-copy">
        <strong>Preview only</strong>
        <p>A sample plan — create an account to change it and open the full budget breakdown.</p>
      </div>
      <button class="guest-banner-action" type="button" @click="router.push('/signup')">
        Create account
      </button>
    </div>

    <div class="sticky-cta">
      <div class="cta-copy">
        <small>{{ plan.days }} days · {{ plan.travellers }} {{ plan.travellers === 1 ? 'traveller' : 'travellers' }}</small>
        <strong>{{ formatKes(result.total) }}</strong>
      </div>
      <button class="cta-button" type="button" @click="isGuest ? router.push('/signup') : goToBudget()">
        {{ isGuest ? 'Create an account' : 'See the full budget' }}
        <van-icon :name="isGuest ? 'user-o' : 'arrow'" />
      </button>
      <p class="cta-hint">Itemised breakdown, a day-by-day view and the buffer you actually need.</p>
    </div>
    </div>

    <fieldset class="plan-lock" :disabled="!authReady || isGuest">
    <section class="brief-card" aria-labelledby="brief-title">
      <div class="section-heading">
        <div>
          <div class="section-kicker">{{ finished ? 'Your brief' : 'Trip brief' }}</div>
          <h2 id="brief-title">{{ finished ? 'Ready when you are' : STEP_TITLES[stepIndex] }}</h2>
        </div>
        <span v-if="!finished" class="step-count">{{ stepIndex + 1 }} of {{ TOTAL_STEPS }}</span>
      </div>

      <div v-if="!finished" class="wizard-bar" aria-hidden="true">
        <span :style="{ width: `${((stepIndex + 1) / TOTAL_STEPS) * 100}%` }"></span>
      </div>

      <div v-if="!finished && stepIndex === 0" class="wizard-step">
        <p class="step-hint">When do you land, and who is coming with you?</p>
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
        <p class="step-foot">{{ dateRange }}</p>
      </div>

      <div v-else-if="!finished && stepIndex === 1" class="wizard-step">
        <p class="step-hint">Pick the comfort level you actually want to pay for.</p>
        <div class="style-grid">
          <button
            v-for="style in STYLES"
            :key="style.id"
            type="button"
            class="style-option"
            :class="{ selected: plan.style === style.id }"
            :aria-pressed="plan.style === style.id"
            @click="plan.style = style.id"
          >
            <span class="style-name">{{ style.name }}</span>
            <span class="style-tagline">{{ style.tagline }}</span>
            <span class="style-price">{{ formatKes(nightlyRate(style.id)) }} {{ style.id === 'budget' ? 'per bed' : 'per room' }}</span>
          </button>
        </div>
      </div>

      <div v-else-if="!finished && stepIndex === 2" class="wizard-step">
        <p class="step-hint">Where you sleep decides the ride home at night.</p>
        <div class="area-grid">
          <button
            v-for="area in NEIGHBOURHOODS"
            :key="area.id"
            type="button"
            class="area-option"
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

      <div v-else-if="!finished && stepIndex === 3" class="wizard-step">
        <p class="step-hint">How you eat, and how hard you want to push each day.</p>
        <fieldset class="field-group">
          <legend>How you eat</legend>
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
        </fieldset>

        <fieldset class="field-group">
          <legend>How busy your days are</legend>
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
        </fieldset>
      </div>

      <div v-else-if="!finished" class="wizard-step">
        <p class="step-hint">Anything extra, and how much breathing room to leave.</p>
        <fieldset class="field-group">
          <legend>Shopping and gifts <span class="legend-note">per person</span></legend>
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
        </fieldset>

        <fieldset class="field-group">
          <legend>Safety buffer</legend>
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
          <p class="field-hint">Covers the late-night Bolt, the extra beer and the fare that rose while you were eating.</p>
        </fieldset>

        <fieldset class="field-group">
          <legend>Add-ons</legend>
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
        </fieldset>
      </div>

      <div v-else class="wizard-step">
        <dl class="brief-facts">
          <div>
            <dt>Dates</dt>
            <dd>{{ dateRange }}</dd>
          </div>
          <div>
            <dt>Party</dt>
            <dd>{{ plan.travellers }} {{ plan.travellers === 1 ? 'traveller' : 'travellers' }}</dd>
          </div>
          <div>
            <dt>Style</dt>
            <dd>{{ styleName(plan.style) }}</dd>
          </div>
          <div>
            <dt>Staying in</dt>
            <dd>{{ selectedArea.name }}</dd>
          </div>
          <div>
            <dt>Eating</dt>
            <dd>{{ FOOD_STEPS[plan.food].label }}</dd>
          </div>
          <div>
            <dt>Pace</dt>
            <dd>{{ INTENSITY_STEPS[plan.intensity].label }}</dd>
          </div>
        </dl>
        <button class="edit-brief" type="button" @click="startOver">
          <van-icon name="edit" /> Change answers
        </button>
      </div>

      <div v-if="!finished" class="step-nav">
        <button class="step-back" type="button" :disabled="stepIndex === 0" @click="stepIndex -= 1">
          <van-icon name="arrow-left" /> Back
        </button>
        <button class="step-next" type="button" @click="nextStep">
          {{ stepIndex === TOTAL_STEPS - 1 ? 'Build the day plan' : 'Continue' }}
          <van-icon name="arrow" />
        </button>
      </div>
    </section>

    <section class="templates" aria-labelledby="templates-title">
      <div class="section-heading">
        <div>
          <div class="section-kicker">Shortcuts</div>
          <h2 id="templates-title">Start from a familiar trip</h2>
        </div>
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

const storedTheme = typeof localStorage !== 'undefined' ? localStorage.getItem('nairobi-plan') : null
let initial = DEFAULT_PLAN
try {
  if (storedTheme) initial = normalisePlan(JSON.parse(storedTheme))
} catch {
  initial = DEFAULT_PLAN
}

const plan = reactive({ ...initial })
const result = computed(() => buildBudget(plan))
const selectedArea = computed(() => NEIGHBOURHOODS.find((item) => item.id === plan.area) || NEIGHBOURHOODS[0])

// The brief is asked one question at a time; the day plan appears once it is done.
const TOTAL_STEPS = 5
const STEP_TITLES = [
  'When are you coming?',
  'How do you like to travel?',
  'Where will you sleep?',
  'How you eat and move',
  'Anything extra?',
]
const stepIndex = ref(0)
const finished = ref(Boolean(storedTheme))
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
  padding: 18px 0 6px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: inherit;
  text-decoration: none;
}

.brand-mark {
  width: 38px;
  height: 38px;
  border-radius: 9px;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-copy strong {
  font-size: 16px;
  letter-spacing: -0.02em;
}

.brand-copy small {
  color: var(--color-muted);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.guide-link {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--color-green);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.theme-toggle {
  display: grid;
  width: 38px;
  height: 38px;
  place-items: center;
  border: 1px solid var(--color-line);
  border-radius: 50%;
  background: var(--color-card);
  color: var(--color-ink);
  cursor: pointer;
}

.theme-icon {
  width: 18px;
  height: 18px;
}

.hero {
  padding: 18px 0 22px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-clay);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.eyebrow-line {
  width: 22px;
  height: 1px;
  background: currentColor;
}

.hero h1 {
  margin: 12px 0 10px;
  font-size: clamp(30px, 8vw, 42px);
  font-weight: 650;
  letter-spacing: -0.035em;
  line-height: 1.05;
}

.hero h1 span {
  color: var(--color-green);
}

.hero > p {
  max-width: 46ch;
  margin: 0;
  color: var(--color-muted);
  font-size: 14.5px;
}

.estimate-card {
  display: grid;
  gap: 16px;
  margin-top: 20px;
  padding: 20px;
  border-radius: 20px;
  background: var(--gradient-deep);
  box-shadow: var(--shadow-card);
  color: var(--on-deep);
}

.estimate-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.estimate-label {
  color: var(--on-deep-warm);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.estimate-main strong {
  font-size: clamp(28px, 9vw, 36px);
  font-weight: 650;
  letter-spacing: -0.03em;
}

.estimate-usd {
  font-size: 12.5px;
  opacity: 0.72;
}

.estimate-facts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0;
  padding-top: 14px;
  border-top: 1px solid rgba(253, 246, 236, 0.24);
}

.estimate-facts dt {
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.66;
}

.estimate-facts dd {
  margin: 2px 0 0;
  font-size: 14px;
  font-weight: 600;
}

.brief-card {
  padding: 20px;
  border-radius: 22px;
  background: var(--color-card);
  box-shadow: var(--shadow-card);
}

.section-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.section-kicker {
  color: var(--color-clay);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.section-heading h2 {
  margin: 4px 0 0;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.step-count {
  flex: 0 0 auto;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--color-green-soft);
  color: var(--color-green);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.wizard-bar {
  height: 4px;
  margin: -4px 0 20px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--color-line);
}

.wizard-bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--color-green);
  transition: width 240ms ease;
}

.wizard-step {
  display: grid;
  gap: 16px;
}

.step-hint {
  margin: 0;
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.5;
}

.step-foot {
  margin: 0;
  color: var(--color-green);
  font-size: 12.5px;
  font-weight: 600;
}

.date-field {
  display: grid;
  gap: 6px;
}

.date-field span {
  color: var(--color-muted);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.date-field input {
  width: 100%;
  padding: 11px 13px;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  background: var(--color-card);
  color: var(--color-ink);
  font: inherit;
  font-size: 14px;
}

.step-nav {
  display: flex;
  gap: 10px;
  margin-top: 22px;
}

.step-back,
.step-next {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 13px 16px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 650;
  cursor: pointer;
}

.step-back {
  flex: 0 0 auto;
  padding-inline: 18px;
  border: 1px solid var(--color-line);
  background: transparent;
  color: var(--color-ink);
}

.step-back:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.step-next {
  border: 0;
  background: var(--color-green);
  color: var(--color-on-green);
}

.brief-facts {
  display: grid;
  gap: 10px;
  margin: 0;
}

.brief-facts div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--color-line);
}

.brief-facts dt {
  color: var(--color-muted);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.brief-facts dd {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  text-align: right;
}

.edit-brief {
  justify-self: start;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: transparent;
  color: var(--color-green);
  font: inherit;
  font-size: 12.5px;
  font-weight: 650;
  cursor: pointer;
}

.counter-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.counter {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
  border: 1px solid var(--color-line);
  border-radius: 16px;
}

.counter-label {
  color: var(--color-muted);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.counter-control {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.counter-control button {
  width: 34px;
  height: 34px;
  border: 1px solid var(--color-line);
  border-radius: 50%;
  background: transparent;
  color: var(--color-ink);
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.counter-control output {
  font-size: 20px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.field-group {
  margin: 22px 0 0;
  padding: 0;
  border: 0;
}

.field-group legend {
  margin-bottom: 10px;
  padding: 0;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.legend-note {
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: none;
}

.style-grid {
  display: grid;
  gap: 8px;
}

.style-option {
  display: grid;
  gap: 2px;
  padding: 14px 16px;
  border: 1px solid var(--color-line);
  border-radius: 16px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.style-option.selected {
  border-color: var(--color-green);
  background: var(--color-green-soft);
}

.style-name {
  font-size: 15px;
  font-weight: 650;
}

.style-tagline {
  color: var(--color-muted);
  font-size: 12.5px;
}

.style-price {
  margin-top: 4px;
  color: var(--color-green);
  font-size: 12px;
  font-weight: 600;
}

.area-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 8px;
}

.area-option {
  display: grid;
  gap: 2px;
  padding: 10px 12px;
  border: 1px solid var(--color-line);
  border-radius: 14px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.area-option.selected {
  border-color: var(--color-green);
  background: var(--color-green-soft);
}

.area-name {
  font-size: 13px;
  font-weight: 600;
}

.area-price {
  color: var(--color-muted);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

.area-blurb {
  margin: 10px 0 0;
  color: var(--color-muted);
  font-size: 12.5px;
}

.slider-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
}

.slider-head strong {
  font-size: 14.5px;
}

.slider-head span {
  color: var(--color-muted);
  font-size: 12px;
  text-align: end;
}

.range {
  width: 100%;
  height: 34px;
  margin: 0;
  accent-color: var(--color-green);
  background: transparent;
  cursor: pointer;
}

.range-scale {
  display: flex;
  justify-content: space-between;
  color: var(--color-muted);
  font-size: 11px;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 9px 14px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.chip.selected {
  border-color: var(--color-green);
  background: var(--color-green);
  color: var(--color-on-green);
}

.field-hint {
  margin: 10px 0 0;
  color: var(--color-muted);
  font-size: 12px;
}

.toggle-row {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 13px 0;
  border: 0;
  border-top: 1px solid var(--color-line);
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
  font-size: 14px;
  font-weight: 600;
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
  align-items: center;
  width: 40px;
  height: 23px;
  flex: 0 0 auto;
  padding: 2px;
  border-radius: 999px;
  background: var(--color-switch-off);
}

.toggle-switch span {
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: #fffdf8;
  transition: transform 180ms ease;
}

.toggle-switch.on {
  background: var(--color-green);
}

.toggle-switch.on span {
  transform: translateX(17px);
}

.templates {
  margin-top: 26px;
}

.template-chip {
  display: grid;
  gap: 2px;
  padding: 11px 16px;
  border-radius: 16px;
  text-align: start;
}

.template-chip small {
  color: var(--color-muted);
  font-size: 11px;
  font-weight: 500;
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
  opacity: 0.5;
}

.guest-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 14px;
  padding: 12px 14px;
  border: 1px solid var(--color-line);
  border-radius: 14px;
  background: var(--color-card);
}

.guest-banner-copy {
  min-width: 0;
  flex: 1;
}

.guest-banner-copy strong {
  font-size: 12.5px;
}

.guest-banner-copy p {
  margin: 2px 0 0;
  color: var(--color-muted);
  font-size: 11px;
  line-height: 1.45;
}

.guest-banner-action {
  flex: 0 0 auto;
  padding: 8px 12px;
  border: 0;
  border-radius: 9px;
  background: var(--color-green);
  color: var(--color-on-green);
  font: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.sticky-cta {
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
  font-size: 11.5px;
}

.cta-copy strong {
  font-size: 18px;
  font-weight: 650;
  letter-spacing: -0.02em;
}

.cta-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 13px 18px;
  border: 0;
  border-radius: 14px;
  background: var(--color-green);
  color: var(--color-on-green);
  font-size: 14px;
  font-weight: 650;
  white-space: nowrap;
  cursor: pointer;
}

/* Only shown in the desktop summary card. */
.cta-hint {
  display: none;
}

.price-note {
  margin: 26px 0 0;
  color: var(--color-muted);
  font-size: 11.5px;
  line-height: 1.5;
  text-align: center;
}

:root[data-theme="dark"] .estimate-usd,
:root[data-theme="dark"] .estimate-facts dt {
  opacity: 0.8;
}

@media (min-width: 720px) {
  .planner-page {
    padding-inline: 32px;
  }

  .style-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Desktop: the estimate stays beside the form instead of being stacked behind it. */
@media (min-width: 960px) {
  .planner-page {
    display: grid;
    grid-template-columns: minmax(340px, 430px) minmax(0, 1fr);
    grid-template-areas:
      "topbar   topbar"
      "intro    plan"
      "intro    calendar"
      "note     note";
    column-gap: 48px;
    align-items: start;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px 64px;
  }

  .topbar {
    grid-area: topbar;
    padding: 24px 0 4px;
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
    padding: 28px 0 0;
  }

  .hero h1 {
    font-size: 46px;
    line-height: 1.03;
  }

  .hero > p {
    max-width: 40ch;
    font-size: 15.5px;
  }

  .estimate-card {
    margin-top: 24px;
    padding: 24px;
    border-radius: 24px;
  }

  .estimate-label {
    font-size: 12px;
  }

  .estimate-main strong {
    font-size: 40px;
  }

  .estimate-facts {
    gap: 14px;
    padding-top: 16px;
  }

  .estimate-facts dt {
    font-size: 11.5px;
  }

  .estimate-facts dd {
    font-size: 15px;
  }

  .guest-banner {
    margin: 18px 0 0;
    padding: 14px 16px;
  }

  .guest-banner-copy strong {
    font-size: 13.5px;
  }

  .guest-banner-copy p {
    font-size: 12px;
  }

  .guest-banner-action {
    padding: 9px 14px;
    font-size: 12.5px;
  }

  .plan-lock {
    grid-area: plan;
    margin-top: 28px;
  }

  .calendar-slot {
    grid-area: calendar;
  }

  .brief-card {
    padding: 28px;
    border-radius: 26px;
  }

  .templates {
    margin-top: 32px;
  }

  .section-kicker {
    font-size: 11px;
  }

  .section-heading h2 {
    font-size: 21px;
  }

  .counter {
    padding: 16px;
  }

  .counter-label {
    font-size: 12px;
  }

  .counter-control output {
    font-size: 22px;
  }

  .field-group {
    margin-top: 26px;
  }

  .field-group legend {
    font-size: 12.5px;
  }

  .style-option {
    padding: 15px 18px;
  }

  .style-name {
    font-size: 15.5px;
  }

  .style-tagline {
    font-size: 13px;
  }

  .style-price {
    font-size: 12.5px;
  }

  .area-grid {
    grid-template-columns: repeat(auto-fill, minmax(124px, 1fr));
  }

  .area-name {
    font-size: 13.5px;
  }

  .area-price {
    font-size: 12px;
  }

  .area-blurb {
    font-size: 13px;
  }

  .slider-head strong {
    font-size: 15px;
  }

  .slider-head span {
    font-size: 12.5px;
  }

  .range-scale {
    font-size: 11.5px;
  }

  .chip {
    font-size: 13.5px;
  }

  .field-hint {
    font-size: 12.5px;
  }

  .toggle-row {
    padding: 15px 0;
  }

  .toggle-copy strong {
    font-size: 14.5px;
  }

  .toggle-copy small,
  .toggle-price {
    font-size: 12.5px;
  }

  .template-chip small {
    font-size: 11.5px;
  }

  .sticky-cta {
    position: static;
    z-index: auto;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    max-width: none;
    margin: 20px 0 0;
    padding: 20px;
    border: 1px solid var(--color-line);
    border-radius: 20px;
    box-shadow: var(--shadow-card);
  }

  .cta-copy {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }

  .cta-copy small {
    font-size: 12.5px;
  }

  /* The running total already sits in the card above. */
  .cta-copy strong {
    display: none;
  }

  .cta-button {
    justify-content: center;
    padding: 15px 18px;
    font-size: 15px;
  }

  .cta-hint {
    display: block;
    margin: 0;
    color: var(--color-muted);
    font-size: 12px;
    line-height: 1.5;
    text-align: center;
  }

  .price-note {
    grid-area: note;
    margin-top: 44px;
    font-size: 12px;
  }
}
</style>
