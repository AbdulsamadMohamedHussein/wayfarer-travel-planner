<template>
  <div class="budget-page">
    <van-nav-bar left-arrow @click-left="router.push('/')">
      <template #title>
        <span class="nav-brand">
          <img src="../assets/logo.svg" alt="" width="22" height="22" />
          Your Nairobi budget
        </span>
      </template>
    </van-nav-bar>

    <section class="summary-card">
      <div class="summary-head">
        <span class="summary-kicker">Total for the trip</span>
        <strong class="summary-total">{{ formatKes(result.total) }}</strong>
        <span class="summary-usd">{{ formatUsd(result.total) }} at a reference rate</span>
      </div>

      <p class="summary-line">
        {{ plan.days }} {{ plan.days === 1 ? 'day' : 'days' }} ·
        {{ plan.travellers }} {{ plan.travellers === 1 ? 'traveller' : 'travellers' }} ·
        {{ styleName }} in {{ result.area.name }}
      </p>

      <dl class="summary-grid">
        <div>
          <dt>Per person</dt>
          <dd>{{ formatKes(result.perPerson) }}</dd>
        </div>
        <div>
          <dt>Per person, per day</dt>
          <dd>{{ formatKes(result.perPersonPerDay) }}</dd>
        </div>
        <div>
          <dt>Nights</dt>
          <dd>{{ result.nights }}</dd>
        </div>
      </dl>

      <div class="summary-actions">
        <button type="button" class="secondary-button" @click="shareBudget">
          <van-icon name="share-o" /> Share
        </button>
        <button type="button" class="secondary-button" @click="copySummary">
          <van-icon name="records-o" /> Copy breakdown
        </button>
      </div>
    </section>

    <section class="panel" aria-labelledby="breakdown-title">
      <h2 id="breakdown-title">Where it goes</h2>
      <ul class="category-list">
        <li v-for="category in result.categories" :key="category.id">
          <div class="category-head">
            <span class="category-label">{{ category.label }}</span>
            <span class="category-amount">{{ formatKes(category.amount) }}</span>
          </div>
          <div class="bar-track" aria-hidden="true">
            <span class="bar-fill" :style="{ width: barWidth(category.amount) }"></span>
          </div>
          <p class="category-detail">{{ category.detail }} · {{ percentOf(category.amount) }}%</p>
        </li>
      </ul>
    </section>

    <section class="panel" aria-labelledby="daily-title">
      <h2 id="daily-title">Day by day</h2>
      <article v-for="day in visibleDays" :key="day.day" class="day-row">
        <header>
          <strong>Day {{ day.day }}</strong>
          <span v-if="day.note" class="day-note">{{ day.note }}</span>
          <b>{{ formatKes(dayTotal(day)) }}</b>
        </header>
        <div class="day-breakdown">
          <span><i>Stay</i>{{ formatKes(day.stay) }}</span>
          <span><i>Food</i>{{ formatKes(day.food) }}</span>
          <span><i>Rides</i>{{ formatKes(day.transport) }}</span>
          <span><i>Fun</i>{{ formatKes(day.activities) }}</span>
        </div>
      </article>
      <button
        v-if="result.daily.length > 5"
        type="button"
        class="text-button"
        @click="showAllDays = !showAllDays"
      >
        {{ showAllDays ? 'Show fewer days' : `Show all ${result.daily.length} days` }}
      </button>
    </section>

    <section v-if="result.affordable.length" class="panel" aria-labelledby="buys-title">
      <h2 id="buys-title">What one day costs you</h2>
      <p class="panel-note">
        At {{ formatKes(result.perPersonPerDay) }} per person per day, one day of your budget covers any of these.
      </p>
      <ul class="buy-list">
        <li v-for="item in result.affordable" :key="`${item.kind}-${item.name}`">
          <span class="buy-kind">{{ item.kind }}</span>
          <span class="buy-name">{{ item.name }}</span>
          <span class="buy-where">{{ item.where }}</span>
          <span class="buy-price">{{ formatKes(item.amount) }}</span>
        </li>
      </ul>
    </section>

    <section class="panel" aria-labelledby="cheaper-title">
      <h2 id="cheaper-title">Cheaper ways to do this trip</h2>
      <ul class="compare-list">
        <li v-for="alternative in result.styleAlternatives" :key="alternative.name">
          <span>{{ alternative.name }} instead of {{ styleName }}</span>
          <b :class="{ cheaper: alternative.total < result.total }">
            {{ alternative.total < result.total ? '−' : '+' }}{{ formatKes(Math.abs(alternative.total - result.total)) }}
          </b>
        </li>
        <li v-if="result.cheapestArea && result.cheapestArea.total < result.total">
          <span>Stay in {{ result.cheapestArea.name }} instead of {{ result.area.name }}</span>
          <b class="cheaper">−{{ formatKes(result.total - result.cheapestArea.total) }}</b>
        </li>
      </ul>
    </section>

    <section class="panel" aria-labelledby="tips-title">
      <h2 id="tips-title">How to keep it there</h2>
      <ul class="tips-list">
        <li v-for="tip in SAVING_TIPS" :key="tip">{{ tip }}</li>
      </ul>
    </section>

    <section class="panel" aria-labelledby="assumptions-title">
      <h2 id="assumptions-title">What this assumes</h2>
      <ul class="assumptions-list">
        <li v-for="line in ASSUMPTIONS" :key="line">{{ line }}</li>
      </ul>
      <p class="disclaimer">{{ PRICE_NOTE }}</p>
    </section>

    <div class="page-actions">
      <button type="button" class="primary-button" @click="router.push('/')">
        Adjust the plan
      </button>
      <button type="button" class="ghost-button" @click="askGuide">
        Ask about Nairobi
        <van-icon name="arrow" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { ASSUMPTIONS, PRICE_NOTE, SAVING_TIPS, STYLES } from '../data/nairobi'
import { DEFAULT_PLAN, buildBudget, formatKes, formatUsd, normalisePlan } from '../utils/budget'

const route = useRoute()
const router = useRouter()
const showAllDays = ref(false)

const storedPlan = (() => {
  try {
    return JSON.parse(localStorage.getItem('nairobi-plan') || 'null')
  } catch {
    return null
  }
})()

const plan = computed(() => normalisePlan({ ...DEFAULT_PLAN, ...(storedPlan || {}), ...route.query }))
const result = computed(() => buildBudget(plan.value))
const styleName = computed(() => STYLES.find((item) => item.id === plan.value.style)?.name || 'Mid-range')
const visibleDays = computed(() => (showAllDays.value ? result.value.daily : result.value.daily.slice(0, 5)))

const dayTotal = (day) => day.stay + day.food + day.transport + day.activities
const percentOf = (amount) => Math.round((amount / (result.value.total || 1)) * 100)
const barWidth = (amount) => `${Math.max((amount / (result.value.total || 1)) * 100, 1.5)}%`

const summaryText = () => {
  const lines = [
    `Nairobi budget — ${plan.value.days} days, ${plan.value.travellers} travellers, ${styleName.value} in ${result.value.area.name}`,
    `Total: ${formatKes(result.value.total)} (${formatKes(result.value.perPerson)} per person)`,
    '',
    ...result.value.categories.map((category) => `${category.label}: ${formatKes(category.amount)}`),
    '',
    'Estimated with Nairobi Budget. Prices are indicative — confirm before booking.',
  ]
  return lines.join('\n')
}

const copySummary = async () => {
  try {
    await navigator.clipboard.writeText(summaryText())
    showToast('Breakdown copied')
  } catch {
    showToast('Could not copy on this device')
  }
}

const shareBudget = async () => {
  const url = window.location.href
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Nairobi trip budget', text: summaryText(), url })
      return
    } catch {
      // User dismissed the share sheet; fall through to copying the link.
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    showToast('Link copied')
  } catch {
    showToast('Could not copy the link')
  }
}

const askGuide = () => {
  const prompt = `My Nairobi trip is ${plan.value.days} days for ${plan.value.travellers} travellers on a ${styleName.value.toLowerCase()} budget in ${result.value.area.name}. My budget is ${formatKes(result.value.total)}. What should I do with this money, day by day?`
  try {
    sessionStorage.setItem('wayfarer-itinerary', JSON.stringify({ prompt, display: 'Nairobi budget advice' }))
    router.push({ name: 'chat', query: { plan: 'itinerary' } })
  } catch {
    router.push({ name: 'chat', query: { prompt } })
  }
}
</script>

<style scoped>
.nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
}

.nav-brand img {
  border-radius: 5px;
}

.budget-page {
  min-height: 100vh;
  padding: 0 20px 40px;
  background: var(--color-canvas);
}

.summary-card {
  margin-top: 16px;
  padding: 22px;
  border-radius: 22px;
  background: linear-gradient(150deg, var(--color-green) 0%, #17382b 100%);
  box-shadow: var(--shadow-card);
  color: #f4f7f3;
}

.summary-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.summary-kicker {
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.72;
}

.summary-total {
  font-size: clamp(30px, 10vw, 40px);
  font-weight: 650;
  letter-spacing: -0.035em;
}

.summary-usd {
  font-size: 12.5px;
  opacity: 0.72;
}

.summary-line {
  margin: 12px 0 0;
  font-size: 13px;
  opacity: 0.86;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 16px 0 0;
  padding-top: 14px;
  border-top: 1px solid rgba(244, 247, 243, 0.18);
}

.summary-grid dt {
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.66;
}

.summary-grid dd {
  margin: 2px 0 0;
  font-size: 13.5px;
  font-weight: 600;
}

.summary-actions {
  display: flex;
  gap: 8px;
  margin-top: 18px;
}

.secondary-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 14px;
  border: 1px solid rgba(244, 247, 243, 0.28);
  border-radius: 999px;
  background: rgba(244, 247, 243, 0.08);
  color: #f4f7f3;
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.panel {
  margin-top: 14px;
  padding: 20px;
  border-radius: 20px;
  background: var(--color-card);
  box-shadow: var(--shadow-card);
}

.panel h2 {
  margin: 0 0 14px;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.015em;
}

.panel-note {
  margin: -6px 0 12px;
  color: var(--color-muted);
  font-size: 12.5px;
}

.category-list,
.buy-list,
.compare-list,
.tips-list,
.assumptions-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.category-list li + li {
  margin-top: 16px;
}

.category-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.category-label {
  font-size: 14px;
  font-weight: 600;
}

.category-amount {
  font-size: 14px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.bar-track {
  height: 6px;
  margin: 7px 0 6px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(37, 42, 38, 0.08);
}

.bar-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--color-green);
}

.category-detail {
  margin: 0;
  color: var(--color-muted);
  font-size: 11.5px;
}

.day-row {
  padding: 12px 0;
  border-top: 1px solid rgba(37, 42, 38, 0.08);
}

.day-row header {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.day-row header strong {
  font-size: 13.5px;
}

.day-note {
  flex: 1;
  color: var(--color-green);
  font-size: 11.5px;
  font-weight: 600;
}

.day-row header b {
  font-size: 13.5px;
  font-variant-numeric: tabular-nums;
}

.day-breakdown {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-top: 6px;
}

.day-breakdown span {
  display: flex;
  flex-direction: column;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

.day-breakdown i {
  color: var(--color-muted);
  font-size: 10px;
  font-style: normal;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.text-button {
  margin-top: 12px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-green);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.buy-list li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: baseline;
  gap: 4px 10px;
  padding: 10px 0;
  border-top: 1px solid rgba(37, 42, 38, 0.08);
}

.buy-kind {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(43, 96, 72, 0.1);
  color: var(--color-green);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.buy-name {
  font-size: 13.5px;
  font-weight: 600;
}

.buy-where {
  grid-column: 2 / 3;
  color: var(--color-muted);
  font-size: 11.5px;
}

.buy-price {
  font-size: 13px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.compare-list li {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid rgba(37, 42, 38, 0.08);
  font-size: 13px;
}

.compare-list b {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.compare-list b.cheaper {
  color: var(--color-green);
}

.tips-list li,
.assumptions-list li {
  position: relative;
  padding: 8px 0 8px 16px;
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.5;
}

.tips-list li::before,
.assumptions-list li::before {
  content: "";
  position: absolute;
  inset-inline-start: 2px;
  inset-block-start: 15px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-green);
  opacity: 0.7;
}

.disclaimer {
  margin: 14px 0 0;
  padding-top: 12px;
  border-top: 1px solid rgba(37, 42, 38, 0.08);
  color: var(--color-muted);
  font-size: 11.5px;
  line-height: 1.5;
}

.page-actions {
  display: grid;
  gap: 8px;
  margin-top: 18px;
}

.primary-button {
  padding: 15px;
  border: 0;
  border-radius: 16px;
  background: var(--color-green);
  color: #f6f8f5;
  font: inherit;
  font-size: 14.5px;
  font-weight: 650;
  cursor: pointer;
}

.ghost-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px;
  border: 1px solid rgba(37, 42, 38, 0.14);
  border-radius: 16px;
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

:root[data-theme="dark"] .panel,
:root[data-theme="dark"] .bar-track {
  border-color: rgba(231, 234, 231, 0.12);
}

:root[data-theme="dark"] .bar-track {
  background: rgba(231, 234, 231, 0.12);
}

:root[data-theme="dark"] .buy-list li,
:root[data-theme="dark"] .compare-list li,
:root[data-theme="dark"] .day-row,
:root[data-theme="dark"] .disclaimer {
  border-color: rgba(231, 234, 231, 0.1);
}

:root[data-theme="dark"] .ghost-button {
  border-color: rgba(231, 234, 231, 0.18);
}

@media (min-width: 720px) {
  .budget-page {
    padding-inline: 32px;
  }
}

@media (min-width: 960px) {
  .budget-page {
    max-width: 900px;
    margin: 0 auto;
    padding: 0 40px 72px;
  }

  .summary-card {
    margin-top: 26px;
    padding: 28px;
    border-radius: 26px;
  }

  .summary-kicker {
    font-size: 12px;
  }

  .summary-usd {
    font-size: 13.5px;
  }

  .summary-line {
    font-size: 14px;
  }

  .summary-grid dt {
    font-size: 11.5px;
  }

  .summary-grid dd {
    font-size: 15px;
  }

  .panel {
    margin-top: 20px;
    padding: 24px;
  }

  .panel h2 {
    font-size: 20px;
  }

  .category-label,
  .category-amount {
    font-size: 14.5px;
  }

  .category-detail,
  .panel-note {
    font-size: 13px;
  }

  .day-row header strong,
  .day-row header b {
    font-size: 14.5px;
  }

  .day-breakdown span {
    font-size: 12.5px;
  }
}
</style>
