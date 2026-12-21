<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { language, setTheme, t, theme } from '../i18n'

const router = useRouter()
const showCityPicker = ref(false)
const destinationSearch = ref('')
const isDarkMode = computed(() => theme.value === 'dark' ||
  (theme.value === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches))

const toggleTheme = () => setTheme(isDarkMode.value ? 'light' : 'dark')

const formData = reactive({
  city: '',
  cities: [],
  budget: '',
  days: '',
  currency: 'CNY',
  pace: 3,
  traveler: 'solo',
  mustInclude: '',
  avoid: '',
  templateTag: ''
})

const specificsOpen = ref(false)

const destinations = [
  ['Beijing', 'CN', 'CNY'], ['Shanghai', 'CN', 'CNY'], ['Chengdu', 'CN', 'CNY'],
  ['Guangzhou', 'CN', 'CNY'], ['Hangzhou', 'CN', 'CNY'], ['Chongqing', 'CN', 'CNY'],
  ["Xi'an", 'CN', 'CNY'], ['Shenzhen', 'CN', 'CNY'], ['Nanjing', 'CN', 'CNY'],
  ['Tianjin', 'CN', 'CNY'], ['Wuhan', 'CN', 'CNY'], ['Kunming', 'CN', 'CNY'],
  ['Hong Kong', 'HK', 'HKD'], ['Macau', 'MO', 'MOP'], ['Taipei', 'TW', 'TWD'],
  ['Tokyo', 'JP', 'JPY'], ['Kyoto', 'JP', 'JPY'], ['Osaka', 'JP', 'JPY'],
  ['Seoul', 'KR', 'KRW'], ['Busan', 'KR', 'KRW'], ['Bangkok', 'TH', 'THB'],
  ['Chiang Mai', 'TH', 'THB'], ['Singapore', 'SG', 'SGD'], ['Kuala Lumpur', 'MY', 'MYR'],
  ['Bali', 'ID', 'IDR'], ['Hanoi', 'VN', 'VND'], ['Ho Chi Minh City', 'VN', 'VND'],
  ['Manila', 'PH', 'PHP'], ['Mumbai', 'IN', 'INR'], ['New Delhi', 'IN', 'INR'],
  ['Dubai', 'AE', 'AED'], ['Istanbul', 'TR', 'TRY'], ['Sydney', 'AU', 'AUD'],
  ['Melbourne', 'AU', 'AUD'], ['Auckland', 'NZ', 'NZD'],
  ['London', 'GB', 'GBP'], ['Paris', 'FR', 'EUR'], ['Nice', 'FR', 'EUR'],
  ['Rome', 'IT', 'EUR'], ['Florence', 'IT', 'EUR'], ['Barcelona', 'ES', 'EUR'],
  ['Madrid', 'ES', 'EUR'], ['Amsterdam', 'NL', 'EUR'], ['Berlin', 'DE', 'EUR'],
  ['Munich', 'DE', 'EUR'], ['Lisbon', 'PT', 'EUR'], ['Athens', 'GR', 'EUR'],
  ['Zurich', 'CH', 'CHF'], ['Prague', 'CZ', 'CZK'], ['Vienna', 'AT', 'EUR'],
  ['Reykjavik', 'IS', 'ISK'], ['Copenhagen', 'DK', 'DKK'], ['Stockholm', 'SE', 'SEK'],
  ['Oslo', 'NO', 'NOK'], ['New York', 'US', 'USD'], ['Los Angeles', 'US', 'USD'],
  ['San Francisco', 'US', 'USD'], ['Honolulu', 'US', 'USD'], ['Toronto', 'CA', 'CAD'],
  ['Vancouver', 'CA', 'CAD'], ['Mexico City', 'MX', 'MXN'], ['Cancun', 'MX', 'MXN'],
  ['Rio de Janeiro', 'BR', 'BRL'], ['Buenos Aires', 'AR', 'ARS'],
  ['Cape Town', 'ZA', 'ZAR'], ['Marrakech', 'MA', 'MAD'], ['Cairo', 'EG', 'EGP'],
  ['Sapporo', 'JP', 'JPY'], ['Fukuoka', 'JP', 'JPY'],
  ['Jeju City', 'KR', 'KRW'], ['Phuket', 'TH', 'THB'], ['Siem Reap', 'KH', 'KHR'],
  ['Phnom Penh', 'KH', 'KHR'], ['Luang Prabang', 'LA', 'LAK'], ['Kathmandu', 'NP', 'NPR'],
  ['Pokhara', 'NP', 'NPR'], ['Colombo', 'LK', 'LKR'], ['Malé', 'MV', 'MVR'],
  ['George Town', 'MY', 'MYR'], ['Yogyakarta', 'ID', 'IDR'],
  ['Almaty', 'KZ', 'KZT'], ['Tashkent', 'UZ', 'UZS'], ['Samarkand', 'UZ', 'UZS'],
  ['Jaipur', 'IN', 'INR'],
  ['Kochi', 'IN', 'INR'], ['Tbilisi', 'GE', 'GEL'], ['Yerevan', 'AM', 'AMD'],
  ['Baku', 'AZ', 'AZN'], ['Muscat', 'OM', 'OMR'], ['Doha', 'QA', 'QAR'],
  ['Riyadh', 'SA', 'SAR'], ['Tel Aviv', 'IL', 'ILS'], ['Amman', 'JO', 'JOD'],
  ['Jerusalem', 'IL', 'ILS'], ['Edinburgh', 'GB', 'GBP'], ['Manchester', 'GB', 'GBP'],
  ['Dublin', 'IE', 'EUR'], ['Porto', 'PT', 'EUR'], ['Seville', 'ES', 'EUR'],
  ['Valencia', 'ES', 'EUR'], ['Milan', 'IT', 'EUR'], ['Venice', 'IT', 'EUR'],
  ['Naples', 'IT', 'EUR'], ['Brussels', 'BE', 'EUR'], ['Budapest', 'HU', 'HUF'],
  ['Krakow', 'PL', 'PLN'], ['Warsaw', 'PL', 'PLN'], ['Dubrovnik', 'HR', 'EUR'],
  ['Split', 'HR', 'EUR'], ['Tallinn', 'EE', 'EUR'], ['Helsinki', 'FI', 'EUR'],
  ['Ljubljana', 'SI', 'EUR'], ['Sarajevo', 'BA', 'BAM'], ['Sofia', 'BG', 'BGN'],
  ['Bucharest', 'RO', 'RON'], ['Belgrade', 'RS', 'RSD'],
  ['Antalya', 'TR', 'TRY'], ['Tunis', 'TN', 'TND'], ['Nairobi', 'KE', 'KES'],
  ['Zanzibar City', 'TZ', 'TZS'], ['Dar es Salaam', 'TZ', 'TZS'],
  ['Accra', 'GH', 'GHS'], ['Lagos', 'NG', 'NGN'], ['Addis Ababa', 'ET', 'ETB'],
  ['Casablanca', 'MA', 'MAD'], ['Fez', 'MA', 'MAD'], ['Johannesburg', 'ZA', 'ZAR'],
  ['Dakar', 'SN', 'XOF'], ['Kigali', 'RW', 'RWF'], ['Alexandria', 'EG', 'EGP'],
  ['Luxor', 'EG', 'EGP'], ['Windhoek', 'NA', 'NAD'], ['Lusaka', 'ZM', 'ZMW'],
  ['San Diego', 'US', 'USD'], ['Chicago', 'US', 'USD'], ['Miami', 'US', 'USD'],
  ['Seattle', 'US', 'USD'], ['Boston', 'US', 'USD'], ['Montreal', 'CA', 'CAD'],
  ['Quebec City', 'CA', 'CAD'], ['Guadalajara', 'MX', 'MXN'], ['Oaxaca', 'MX', 'MXN'],
  ['Cartagena', 'CO', 'COP'], ['Bogotá', 'CO', 'COP'], ['Lima', 'PE', 'PEN'],
  ['Cusco', 'PE', 'PEN'], ['Santiago', 'CL', 'CLP'], ['Medellín', 'CO', 'COP'],
  ['São Paulo', 'BR', 'BRL'], ['Mendoza', 'AR', 'ARS'], ['Montevideo', 'UY', 'UYU'],
  ['Panama City', 'PA', 'USD'], ['San José', 'CR', 'CRC'], ['Havana', 'CU', 'CUP'],
  ['Quito', 'EC', 'USD'], ['La Paz', 'BO', 'BOB'], ['San Juan', 'PR', 'USD'],
  ['Salvador', 'BR', 'BRL'],
  ['Perth', 'AU', 'AUD'], ['Brisbane', 'AU', 'AUD'], ['Queenstown', 'NZ', 'NZD'],
  ['Wellington', 'NZ', 'NZD'], ['Suva', 'FJ', 'FJD'], ['Port Moresby', 'PG', 'PGK'],
  ['Apia', 'WS', 'WST'], ['Papeete', 'PF', 'XPF']
]

const countryNames = computed(() => new Intl.DisplayNames([language.value], { type: 'region' }))
const currencyNames = computed(() => new Intl.DisplayNames([language.value], { type: 'currency' }))
const tripTemplates = [
  { city: 'Tokyo', days: 5, budget: 100000, tag: 'first-timer' },
  { city: 'Paris', days: 4, budget: 700, tag: 'first-timer' },
  { city: 'New York', days: 4, budget: 1200, tag: 'first-timer' },
  { city: 'Bangkok', days: 5, budget: 25000, tag: 'first-timer' },
  { city: 'Rome', days: 4, budget: 700, tag: 'first-timer' },
  { city: 'Cape Town', days: 5, budget: 18000, tag: 'first-timer' }
]
const travelers = [
  { value: 'solo', label: 'solo', icon: 'user-o' },
  { value: 'couple', label: 'couple', icon: 'like-o' },
  { value: 'family', label: 'family', icon: 'friends-o' },
  { value: 'friends', label: 'friends', icon: 'friends-o' }
]
const paceLabels = ['paceSlow', 'paceEasy', 'paceBalanced', 'paceActive', 'pacePacked']
const paceLabel = computed(() => t(paceLabels[Number(formData.pace) - 1] || 'paceBalanced'))
const selectedDestination = computed(() => destinations.find(([city]) => city === formData.city))
const routePreview = computed(() => {
  const template = tripTemplates.find(({ city }) => city === formData.city) || tripTemplates[0]
  const city = formData.city || template.city
  const destination = destinations.find(([name]) => name === city)
  const duration = formData.days || template.days

  return {
    city: destination ? `${city}, ${countryNames.value.of(destination[1])}` : city,
    duration: `${duration} ${t('days')}`
  }
})
const plannedCities = computed(() => formData.cities.length ? formData.cities : formData.city ? [formData.city] : [])
const isCustomDestination = computed(() => plannedCities.value.some((city) => !destinations.some(([name]) => name === city)))
const destinationDisplay = computed(() => {
  if (!plannedCities.value.length) return t('chooseCity')
  return plannedCities.value.map((city) => {
    const destination = destinations.find(([name]) => name === city)
    return destination ? `${city}, ${countryNames.value.of(destination[1])}` : city
  }).join(' → ')
})
const filteredDestinations = computed(() => {
  const query = destinationSearch.value.trim().toLocaleLowerCase()
  if (!query) return destinations
  return destinations.filter(([city, country]) =>
    `${city} ${countryNames.value.of(country)}`.toLocaleLowerCase().includes(query)
  )
})
const showCustomDestination = computed(() => {
  const query = destinationSearch.value.trim()
  return query.length > 0 &&
    !destinations.some(([city]) => city.toLocaleLowerCase() === query.toLocaleLowerCase()) &&
    !formData.cities.includes(query)
})
const currencyOptions = [...new Set([
  'USD', 'EUR', 'GBP', 'JPY', 'CNY', 'CAD', 'AUD', 'SGD', 'INR', 'MXN', 'BRL',
  'XOF', 'RWF', 'NAD', 'ZMW', 'KZT', 'UZS', 'BAM', 'BGN', 'RON', 'RSD', 'CUP',
  'BOB', 'PGK', 'WST',
  ...destinations.map(([, , currency]) => currency)
])]

const addingCity = ref(false)

const openCityPicker = (addToTrip = false) => {
  destinationSearch.value = ''
  addingCity.value = addToTrip
  showCityPicker.value = true
}

const handleSubmit = () => {
  const budget = Number(formData.budget)
  const days = Number(formData.days)

  if (!plannedCities.value.length) {
    showToast(t('chooseDestinationFirst'))
    return
  }
  if (!Number.isFinite(budget) || budget <= 0) {
    showToast(t('enterBudget'))
    return
  }
  if (!Number.isInteger(days) || days < 1 || days > 30) {
    showToast(t('enterDays'))
    return
  }

  const paceInstructions = [
    'Plan 1 to 2 meaningful activities per day, with generous downtime.',
    'Plan 2 to 3 activities per day and keep transitions unhurried.',
    'Plan 3 to 4 activities per day, balancing highlights with breaks.',
    'Plan 4 to 5 activities per day, grouping nearby places to limit travel.',
    'Plan full days with several worthwhile stops, while keeping realistic meal and rest breaks.'
  ][Number(formData.pace) - 1]
  const promptSections = [
    `${t('itineraryPrompt')}: Create a complete ${days}-day travel itinerary for ${destinationDisplay.value}.`,
    plannedCities.value.length > 1 ? `Visit these cities in this order: ${plannedCities.value.join(' → ')}. The ${days} days are the total for the whole trip. Include realistic intercity transfers and travel time, allocate nights sensibly, and explain if this route is too rushed rather than cramming every stop.` : '',
    `My total budget for the entire travel party is ${new Intl.NumberFormat(language.value, { style: 'currency', currency: formData.currency }).format(budget)}, excluding international flights. The group is ${formData.traveler}.`,
    formData.traveler === 'family' ? 'The family size and children’s ages are not specified; do not assume them silently, and state when they materially affect recommendations or costs.' : '',
    `Pace preference: ${paceInstructions}`,
    formData.templateTag ? `Trip context: ${formData.templateTag}. Treat this as a first-time visit and prioritize orientation and essential highlights.` : '',
    formData.mustInclude.trim() ? `Must include these traveler-requested places or experiences: ${formData.mustInclude.trim()}. Address each one; explain clearly if any cannot reasonably fit.` : '',
    formData.avoid.trim() ? `Avoid these traveler preferences or experiences: ${formData.avoid.trim()}.` : '',
    isCustomDestination.value ? 'The traveler entered this destination manually; ask for clarification if the city or country is ambiguous, and do not assume its local currency.' : '',
    'Include a practical day-by-day schedule with morning, afternoon, and evening activities; realistic time estimates; transport between stops; approximate local costs and a total budget breakdown; a recommended area to stay; booking and entry requirements to verify; and useful local safety and cultural tips.',
    `Reply in ${languagesByCode[language.value] || 'English'}. State assumptions, never invent live information, and cover every requested section.`
  ].filter(Boolean)
  const prompt = promptSections.join('\n\n')
  const display = `${t('plan')}: ${days} ${t('days')} · ${plannedCities.value.join(' → ')}`

  try {
    sessionStorage.setItem('wayfarer-itinerary', JSON.stringify({ prompt, display }))
    router.push({ name: 'chat', query: { plan: 'itinerary' } })
  } catch {
    router.push({ name: 'chat', query: { prompt, display } })
  }
}

const selectCity = (city) => {
  const destination = destinations.find(([name]) => name === city)
  if (addingCity.value) {
    if (formData.cities.includes(city) || formData.cities.length >= 6) return
    formData.cities.push(city)
    if (!formData.city) {
      formData.city = city
      if (destination) formData.currency = destination[2]
    }
  } else {
    formData.city = city
    formData.cities = [city]
    if (destination) formData.currency = destination[2]
  }
  formData.templateTag = ''
  addingCity.value = false
  showCityPicker.value = false
}

const removeCity = (city) => {
  formData.cities = formData.cities.filter((item) => item !== city)
  formData.city = formData.cities[0] || ''
  const destination = destinations.find(([name]) => name === formData.city)
  if (destination) formData.currency = destination[2]
  else if (formData.city) formData.currency = 'USD'
  else formData.templateTag = ''
}

const applyTemplate = (template) => {
  selectCity(template.city)
  formData.days = template.days
  formData.budget = template.budget
  formData.traveler = 'solo'
  formData.pace = 3
  formData.mustInclude = ''
  formData.avoid = ''
  formData.templateTag = template.tag
}

const languagesByCode = {
  en: 'English', es: 'Spanish', fr: 'French', zh: 'Chinese', ja: 'Japanese',
  ar: 'Arabic', ru: 'Russian', pt: 'Portuguese'
}

const selectCustomDestination = () => {
  const destination = destinationSearch.value.trim()
  if (!destination) return
  if (addingCity.value) {
    if (formData.cities.includes(destination) || formData.cities.length >= 6) return
    formData.cities.push(destination)
    if (!formData.city) {
      formData.city = destination
      formData.currency = 'USD'
    }
  } else {
    formData.city = destination
    formData.cities = [destination]
    formData.currency = 'USD'
  }
  formData.templateTag = ''
  addingCity.value = false
  showCityPicker.value = false
}

const selectedDestinationFor = (city) => destinations.find(([name]) => name === city)
</script>

<template>
  <main class="planner-page">
    <header class="topbar">
      <a class="brand" href="/" aria-label="Wayfarer home" @click.prevent="router.push('/')">
        <span class="brand-mark" aria-hidden="true">
          <van-icon name="guide-o" />
        </span>
        <span>Wayfarer</span>
      </a>
      <div class="header-actions">
        <button class="assistant-link" type="button" @click="router.push('/chat')">
          {{ t('yourGuide') }}
          <van-icon name="arrow" />
        </button>
        <button
          class="theme-toggle"
          type="button"
          :aria-label="isDarkMode ? t('themeLight') : t('themeDark')"
          :title="isDarkMode ? t('themeLight') : t('themeDark')"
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

    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-line"></span> {{ t('heroEyebrow') }}</div>
        <h1 id="hero-title">{{ t('heroFirst') }}<br /><span>{{ t('heroSecond') }}</span></h1>
        <p>{{ t('heroDescription') }}</p>
      </div>
      <aside class="hero-art" :aria-label="t('tripIdea')">
        <div class="route-card">
          <span class="route-card-label">{{ t('tripIdea') }}</span>
          <strong>{{ routePreview.city }}</strong>
          <div class="route-line" aria-hidden="true">
            <span class="route-point route-point-start"></span>
            <span class="route-point route-point-end"></span>
          </div>
          <small>{{ routePreview.duration }} · {{ t('firstTimer') }}</small>
        </div>
      </aside>
    </section>

    <section class="planner-card" aria-labelledby="planner-title">
      <div class="planner-heading">
        <div>
          <div class="section-kicker">{{ t('plannerKicker') }}</div>
          <h2 id="planner-title">{{ t('plannerTitle') }}</h2>
        </div>
      </div>

      <button class="destination-field" type="button" @click="openCityPicker">
        <span class="field-icon"><van-icon name="location-o" /></span>
        <span class="field-copy">
          <span class="field-label">{{ t('destination') }}</span>
          <span class="field-value" :class="{ placeholder: !formData.city }">
            {{ destinationDisplay }}
          </span>
        </span>
        <van-icon name="arrow" class="field-arrow" />
      </button>

      <div v-if="formData.city" class="multi-city-controls">
        <div v-if="plannedCities.length > 1" class="multi-city-list" :aria-label="t('multiCityHint')">
          <span v-for="city in plannedCities" :key="city" class="multi-city-chip">
            {{ city }}
            <button type="button" :aria-label="`${t('removeCity')} ${city}`" @click.stop="removeCity(city)">
              <van-icon name="cross" />
            </button>
          </span>
        </div>
        <button
          v-if="plannedCities.length < 6"
          class="add-city-button"
          type="button"
          @click="openCityPicker(true)"
        >
          <van-icon name="plus" /> {{ t('addAnotherCity') }}
        </button>
        <span v-else class="city-limit-note">{{ t('maxCities') }}</span>
        <p>{{ t('multiCityHint') }}</p>
      </div>

      <div class="trip-fields">
        <label class="trip-field">
          <span class="field-icon field-icon-budget"><van-icon name="gold-coin-o" /></span>
          <span class="field-copy">
            <span class="field-label">{{ t('budget') }} <span class="field-unit">{{ formData.currency }}</span></span>
            <span class="input-line">
              <span class="currency">{{ new Intl.NumberFormat(language, { style: 'currency', currency: formData.currency }).formatToParts(0).find((part) => part.type === 'currency').value }}</span>
              <input v-model="formData.budget" inputmode="numeric" type="number" min="1" :placeholder="t('budgetPlaceholder')" :aria-label="`${t('budget')} ${formData.currency}`" />
            </span>
          </span>
        </label>
        <span class="field-divider" aria-hidden="true"></span>
        <label class="trip-field">
          <span class="field-icon field-icon-days"><van-icon name="calendar-o" /></span>
          <span class="field-copy">
            <span class="field-label">{{ t('howLong') }}</span>
            <span class="input-line">
              <input v-model="formData.days" inputmode="numeric" type="number" min="1" max="30" :placeholder="t('days')" :aria-label="t('howLong')" />
              <span class="field-unit">{{ t('days') }}</span>
            </span>
          </span>
        </label>
      </div>

      <p class="group-budget-hint">{{ t('groupBudgetHint') }}</p>

      <section class="pace-control" aria-labelledby="pace-label">
        <div class="control-heading">
          <span id="pace-label" class="field-label">{{ t('pace') }}</span>
          <output class="pace-value">{{ paceLabel }}</output>
        </div>
        <input
          v-model.number="formData.pace"
          class="pace-slider"
          type="range"
          min="1"
          max="5"
          step="1"
          :aria-label="t('pace')"
          :aria-valuetext="paceLabel"
        />
        <div class="pace-endpoints" aria-hidden="true">
          <span>{{ t('paceSlow') }}</span>
          <span>{{ t('pacePacked') }}</span>
        </div>
      </section>

      <fieldset class="traveler-selector">
        <legend class="field-label">{{ t('travelers') }}</legend>
        <div class="traveler-options">
          <button
            v-for="traveler in travelers"
            :key="traveler.value"
            type="button"
            class="traveler-option"
            :class="{ selected: formData.traveler === traveler.value }"
            :aria-pressed="formData.traveler === traveler.value"
            @click="formData.traveler = traveler.value"
          >
            <van-icon :name="traveler.icon" />
            <span>{{ t(traveler.label) }}</span>
          </button>
        </div>
      </fieldset>

      <label class="currency-field">
        <span>{{ t('customCurrency') }}</span>
        <select v-model="formData.currency" :aria-label="t('customCurrency')">
          <option v-for="currency in currencyOptions" :key="currency" :value="currency">
            {{ currency }} — {{ currencyNames.of(currency) }}
          </option>
        </select>
        <small>{{ t('currencyHint') }}</small>
      </label>

      <button class="plan-button" type="button" @click="handleSubmit">
        <span>{{ t('plan') }}</span>
        <span class="button-arrow"><van-icon name="arrow" /></span>
      </button>
      <button
        class="specifics-toggle"
        type="button"
        :aria-expanded="specificsOpen"
        @click="specificsOpen = !specificsOpen"
      >
        {{ t('moreSpecifics') }}
      </button>
      <div v-if="specificsOpen" class="specifics-fields">
        <label class="specifics-field">
          <span>{{ t('mustInclude') }}</span>
          <textarea v-model="formData.mustInclude" rows="2" :placeholder="t('mustIncludePlaceholder')"></textarea>
        </label>
        <label class="specifics-field">
          <span>{{ t('avoid') }}</span>
          <textarea v-model="formData.avoid" rows="2" :placeholder="t('avoidPlaceholder')"></textarea>
        </label>
      </div>
      <p class="privacy-note"><van-icon name="shield-o" /> {{ t('privacy') }}</p>
    </section>

    <section class="destinations-section" aria-labelledby="destinations-title">
      <div class="section-heading">
        <div>
          <div class="section-kicker">{{ t('inspiration') }}</div>
          <h2 id="destinations-title">{{ t('popular') }}</h2>
        </div>
        <button class="text-link" type="button" @click="openCityPicker">
          {{ t('allPlaces') }} <van-icon name="arrow" />
        </button>
      </div>
      <div class="destination-list">
        <button
          v-for="template in tripTemplates"
          :key="template.city"
          type="button"
          class="destination-chip"
          :class="{ selected: formData.city === template.city && formData.templateTag === template.tag }"
          @click="applyTemplate(template)"
        >
          <span class="template-copy">
            <strong>{{ template.city }}, {{ countryNames.of(selectedDestinationFor(template.city)[1]) }}</strong>
            <small>{{ template.days }} {{ t('days') }} · {{ t('firstTimer') }}</small>
          </span>
          <van-icon v-if="formData.city === template.city && formData.templateTag === template.tag" name="success" />
        </button>
      </div>
    </section>

    <section class="guide-banner" :aria-label="t('yourGuide')">
      <div class="guide-icon"><van-icon name="chat-o" /></div>
      <div class="guide-copy">
        <strong>{{ t('assistantTitle') }}</strong>
        <span>{{ t('assistantDescription') }}</span>
      </div>
      <button type="button" :aria-label="t('yourGuide')" @click="router.push('/chat')">
        <van-icon name="arrow" />
      </button>
    </section>

    <van-popup
      v-model:show="showCityPicker"
      class="destination-popup"
      round
      position="bottom"
      safe-area-inset-bottom
      :style="{ height: '78%' }"
    >
      <section class="destination-picker">
        <header class="destination-picker-header">
          <h2>{{ addingCity ? t('addAnotherCity') : t('chooseDestination') }}</h2>
          <button type="button" :aria-label="t('back')" @click="showCityPicker = false">
            <van-icon name="cross" />
          </button>
        </header>
        <label class="destination-search">
          <van-icon name="search" />
          <input v-model="destinationSearch" type="search" :placeholder="t('citySearchPlaceholder')" />
          <button v-if="destinationSearch" type="button" :aria-label="t('back')" @click="destinationSearch = ''">
            <van-icon name="clear" />
          </button>
        </label>
        <div class="destination-results">
          <button
            v-for="([city, country], index) in filteredDestinations"
            :key="`${city}-${country}-${index}`"
            class="destination-result"
            type="button"
            :disabled="addingCity && formData.cities.includes(city)"
            @click="selectCity(city)"
          >
            <span class="result-pin"><van-icon name="location-o" /></span>
            <span class="result-name">{{ city }}<small>{{ countryNames.of(country) }}</small></span>
            <van-icon v-if="formData.cities.includes(city)" class="result-check" name="success" />
          </button>
          <p v-if="!filteredDestinations.length" class="destination-empty">{{ t('noCityMatches') }}</p>
          <button
            v-if="showCustomDestination"
            class="custom-destination-option"
            type="button"
            @click="selectCustomDestination"
          >
            <van-icon name="add-o" />
            <span>{{ t('useCustomDestination') }}: “{{ destinationSearch.trim() }}”</span>
          </button>
        </div>
      </section>
    </van-popup>
  </main>
</template>

<style scoped>
.planner-page {
  min-height: 100vh;
}

.topbar,
.planner-heading,
.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand,
.assistant-link,
.theme-toggle,
.eyebrow,
.destination-field,
.trip-field,
.input-line,
.text-link,
.multi-city-list,
.multi-city-chip,
.add-city-button,
.destination-picker-header,
.destination-search,
.destination-result,
.custom-destination-option {
  display: flex;
  align-items: center;
}

.brand {
  text-decoration: none;
}

.brand-mark,
.field-icon,
.button-arrow,
.guide-icon,
.guide-banner > button,
.destination-picker-header button,
.destination-search button,
.result-pin {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
}

.hero {
  position: relative;
}

.hero-copy {
  position: relative;
  z-index: 2;
}

.hero-art {
  position: absolute;
}

.route-card {
  position: absolute;
}

.route-line {
  position: relative;
  height: 1px;
}

.route-line::after {
  content: "";
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 0;
  width: 100%;
  height: 1px;
}

.route-point {
  position: absolute;
  z-index: 1;
  inset-block-start: -4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.route-point-start {
  inset-inline-start: -2px;
}

.route-point-end {
  inset-inline-end: -2px;
}

.destination-field {
  width: 100%;
}

.field-copy,
.guide-copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}

.field-icon {
  width: 40px;
  height: 40px;
}

.trip-fields {
  display: flex;
  align-items: center;
}

.trip-field {
  min-width: 0;
  flex: 1;
}

.field-divider {
  width: 1px;
  height: 40px;
  flex: 0 0 auto;
}

.input-line {
  min-width: 0;
}

.plan-button {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
}

.button-arrow {
  width: 32px;
  height: 32px;
}

.specifics-fields,
.specifics-field,
.currency-field,
.destination-list,
.traveler-options {
  display: grid;
}

.specifics-field textarea {
  width: 100%;
}

.privacy-note {
  display: flex;
  align-items: center;
  justify-content: center;
}

.destination-chip,
.guide-banner {
  display: flex;
  align-items: center;
}

.guide-copy {
  gap: 4px;
}

.guide-banner > button {
  display: grid;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  place-items: center;
}

.pace-slider {
  display: block;
  width: 100%;
  height: 24px;
}

.control-heading,
.pace-endpoints {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.traveler-selector {
  min-width: 0;
}

.traveler-options {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.traveler-option {
  display: flex;
  min-width: 0;
  align-items: center;
}

.destination-picker {
  display: flex;
  height: 100%;
  flex-direction: column;
}

.destination-picker-header {
  justify-content: space-between;
}

.destination-results {
  flex: 1;
  overflow: auto;
}

.destination-result {
  width: 100%;
  text-align: start;
}

.result-pin {
  width: 40px;
  height: 40px;
}

.result-name {
  display: grid;
  min-width: 0;
  flex: 1;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.route-card-label,
.route-card strong,
.route-card small {
  display: block;
}

.destination-list {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.destination-chip {
  width: 100%;
  text-align: start;
}

.template-copy {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 4px;
}

.template-copy strong,
.template-copy small {
  display: block;
}

.destination-chip > .van-icon,
.result-check {
  margin-inline-start: auto;
}

.field-value {
  display: block;
}

.input-line input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
}

.input-line input[type="number"] {
  appearance: textfield;
}

.input-line input::-webkit-inner-spin-button,
.input-line input::-webkit-outer-spin-button {
  margin: 0;
  appearance: none;
}

.currency-field select {
  min-width: 80px;
}

.specifics-field textarea {
  resize: vertical;
  line-height: 1.5;
}

.destination-picker-header h2 {
  margin: 0;
}

.destination-search {
  width: 100%;
}

.destination-search input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
}

.destination-search input::placeholder,
.input-line input::placeholder,
.specifics-field textarea::placeholder {
  opacity: 1;
}

.destination-search button,
.destination-picker-header button {
  border: 0;
  background: transparent;
}

.destination-result,
.custom-destination-option {
  min-width: 0;
  border: 0;
  border-bottom: 1px solid var(--page-line);
  background: transparent;
  text-align: start;
}

.destination-result:disabled {
  opacity: 0.55;
}

.destination-empty {
  text-align: center;
}

.custom-destination-option {
  color: var(--page-accent);
}

.destination-result :deep(.van-icon),
.custom-destination-option :deep(.van-icon) {
  flex: 0 0 auto;
}

.pace-slider,
.pace-endpoints {
  direction: inherit;
}

.planner-page {
  --page-canvas: var(--color-canvas);
  --page-surface: var(--color-card);
  --page-subtle: #f7f8f6;
  --page-line: var(--van-border-color, #dfe3df);
  --page-ink: var(--color-ink);
  --page-muted: var(--color-muted);
  --page-quiet: #818982;
  --page-accent: var(--color-green);
  --page-accent-tint: #e9efea;
  --page-button: var(--color-green);
  --page-button-text: #fff;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px 104px;
  background: var(--page-canvas);
  color: var(--page-ink);
}

:global(:root[data-theme="dark"] .planner-page) {
  --page-subtle: #292d2a;
  --page-quiet: var(--color-muted);
  --page-accent-tint: #2b342e;
  --page-button: #e7eae7;
  --page-button-text: #191c1a;
}

.topbar {
  height: 72px;
  gap: 16px;
}

.brand {
  gap: 8px;
  color: var(--page-ink);
  font-size: 18px;
  font-weight: 600;
}

.brand-mark {
  color: var(--page-accent);
  font-size: 22px;
}

.header-actions {
  gap: 8px;
}

.assistant-link,
.theme-toggle {
  min-height: 40px;
  justify-content: center;
  gap: 8px;
  border: 1px solid var(--page-line);
  border-radius: 10px;
  color: var(--page-ink);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.assistant-link {
  padding: 0 14px;
  background: var(--page-surface);
}

.theme-toggle {
  width: 40px;
  min-width: 40px;
  border-radius: 12px;
  padding: 0;
  background: transparent;
}

.theme-icon {
  display: block;
  width: 18px;
  height: 18px;
}

.hero {
  min-height: 360px;
  overflow: hidden;
  border: 1px solid var(--page-line);
  border-radius: 20px;
  background: var(--page-accent-tint);
  color: var(--page-ink);
}

.hero-copy {
  max-width: 560px;
}

.eyebrow {
  gap: 8px;
  color: var(--page-muted);
  font-size: 12px;
  font-weight: 500;
}

.eyebrow-line {
  width: 20px;
  height: 1px;
  background: currentColor;
}

.hero h1 {
  margin: 18px 0 14px;
  font-size: clamp(36px, 5vw, 58px);
  font-weight: 600;
  letter-spacing: -0.055em;
  line-height: 1.05;
}

.hero h1 span {
  color: var(--page-accent);
}

.hero-copy > p {
  max-width: 460px;
  margin: 0;
  color: var(--page-muted);
  font-size: 16px;
  line-height: 1.65;
}

.hero-art {
  z-index: 1;
}

.route-card {
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  padding: 24px;
  border: 1px solid var(--page-line);
  border-radius: 16px;
  background: var(--page-surface);
  box-shadow: var(--shadow-card);
  color: var(--page-ink);
}

.route-card-label {
  color: var(--page-muted);
  font-size: 11px;
  font-weight: 500;
}

.route-card strong {
  overflow-wrap: anywhere;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.25;
}

.route-card small {
  color: var(--page-muted);
  font-size: 12px;
}

.route-line {
  width: 100%;
  margin: 6px 0;
  background: var(--page-line);
}

.route-line::after {
  background: var(--page-accent);
}

.route-point {
  background: var(--page-accent);
  box-shadow: 0 0 0 3px var(--page-surface);
}

.route-point-end {
  background: var(--page-surface);
  outline: 1px solid var(--page-accent);
}

.planner-card {
  margin-top: 32px;
  padding: 32px;
  border: 1px solid var(--page-line);
  border-radius: 20px;
  background: var(--page-surface);
  box-shadow: var(--shadow-card);
}

.planner-heading {
  margin-bottom: 24px;
}

.section-kicker {
  margin-bottom: 4px;
  color: var(--page-muted);
  font-size: 11px;
  font-weight: 500;
}

.planner-heading h2,
.section-heading h2 {
  margin: 0;
  color: var(--page-ink);
  font-size: 24px;
  font-weight: 600;
}

.destination-field {
  min-height: 72px;
  gap: 12px;
  padding: 12px 16px;
  border: 1px solid var(--page-line);
  border-radius: 14px;
  background: var(--page-subtle);
  color: var(--page-ink);
  text-align: start;
  cursor: pointer;
}

.field-icon {
  border-radius: 12px;
  background: var(--page-accent-tint);
  color: var(--page-accent);
  font-size: 18px;
}

.field-copy {
  gap: 2px;
}

.field-label {
  color: var(--page-muted);
  font-size: 12px;
  font-weight: 500;
}

.field-unit {
  margin-inline-start: 4px;
  color: var(--page-quiet);
  font-size: 11px;
  font-weight: 500;
}

.field-value {
  color: var(--page-ink);
  font-size: 15px;
  font-weight: 600;
}

.field-value.placeholder {
  color: var(--page-quiet);
  font-weight: 450;
}

.field-arrow,
.assistant-link .van-icon,
.text-link .van-icon {
  color: var(--page-muted);
}

.multi-city-controls {
  margin-top: 12px;
}

.multi-city-list {
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.multi-city-chip {
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid var(--page-line);
  border-radius: 999px;
  background: var(--page-subtle);
  color: var(--page-ink);
  font-size: 12px;
}

.multi-city-chip button {
  display: grid;
  width: 22px;
  height: 22px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--page-muted);
  cursor: pointer;
}

.add-city-button {
  gap: 6px;
  padding: 4px 0;
  border: 0;
  background: transparent;
  color: var(--page-accent);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.multi-city-controls p,
.city-limit-note {
  margin: 4px 0 0;
  color: var(--page-quiet);
  font-size: 12px;
}

.trip-fields {
  gap: 18px;
  margin-top: 20px;
  padding: 16px;
  border: 1px solid var(--page-line);
  border-radius: 16px;
  background: var(--page-subtle);
}

.trip-field {
  gap: 12px;
}

.field-icon-budget,
.field-icon-days {
  color: var(--page-accent);
}

.field-divider {
  background: var(--page-line);
}

.input-line {
  gap: 6px;
  color: var(--page-ink);
}

.input-line input {
  color: var(--page-ink);
  font-size: 17px;
  font-weight: 600;
}

.input-line input::placeholder {
  color: var(--page-quiet);
}

.currency {
  color: var(--page-ink);
  font-size: 15px;
  font-weight: 600;
}

.group-budget-hint {
  margin: 8px 0 22px;
  color: var(--page-quiet);
  font-size: 12px;
}

.pace-control {
  margin-bottom: 22px;
  padding: 16px;
  border: 1px solid var(--page-line);
  border-radius: 14px;
  background: var(--page-subtle);
}

.control-heading {
  gap: 12px;
}

.pace-value {
  padding: 4px 9px;
  border-radius: 999px;
  background: var(--page-accent-tint);
  color: var(--page-accent);
  font-size: 12px;
  font-weight: 600;
}

.pace-slider {
  margin: 10px 0 2px;
  accent-color: var(--page-accent);
}

.pace-endpoints {
  color: var(--page-quiet);
  font-size: 11px;
}

.traveler-selector {
  margin: 0;
  padding: 0;
  border: 0;
}

.traveler-selector legend {
  margin-bottom: 10px;
}

.traveler-options {
  gap: 8px;
}

.traveler-option {
  justify-content: center;
  gap: 7px;
  min-height: 44px;
  padding: 6px 8px;
  border: 1px solid var(--page-line);
  border-radius: 12px;
  background: var(--page-surface);
  color: var(--page-muted);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.traveler-option.selected {
  border-color: var(--page-accent);
  background: var(--page-accent-tint);
  color: var(--page-accent);
}

.currency-field {
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 8px 12px;
  margin-top: 20px;
  color: var(--page-ink);
  font-size: 13px;
}

.currency-field select {
  width: 100%;
  min-width: 0;
  min-height: 38px;
  padding: 0 10px;
  border: 1px solid var(--page-line);
  border-radius: 9px;
  background: var(--page-surface);
  color: var(--page-ink);
}

.currency-field small {
  grid-column: 1 / -1;
  color: var(--page-quiet);
}

.plan-button {
  min-height: 56px;
  margin-top: 24px;
  padding: 8px 12px 8px 20px;
  border: 0;
  border-radius: 14px;
  background: var(--page-button);
  color: var(--page-button-text);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.button-arrow {
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.18);
  font-size: 16px;
}

.specifics-toggle {
  display: block;
  width: 100%;
  padding: 14px 8px 8px;
  border: 0;
  background: transparent;
  color: var(--page-accent);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.specifics-fields {
  gap: 12px;
  margin-top: 12px;
}

.specifics-field {
  gap: 6px;
  color: var(--page-muted);
  font-size: 12px;
  font-weight: 500;
}

.specifics-field textarea {
  min-height: 68px;
  padding: 10px 12px;
  border: 1px solid var(--page-line);
  border-radius: 10px;
  background: var(--page-subtle);
  color: var(--page-ink);
  font: inherit;
}

.specifics-field textarea::placeholder {
  color: var(--page-quiet);
}

.privacy-note {
  gap: 6px;
  margin: 16px 0 0;
  color: var(--page-quiet);
  font-size: 11px;
}

.destinations-section {
  margin-top: 36px;
}

.section-heading {
  gap: 16px;
  margin-bottom: 16px;
}

.text-link {
  gap: 6px;
  padding: 8px 0;
  border: 0;
  background: transparent;
  color: var(--page-accent);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
}

.destination-list {
  gap: 12px;
}

.destination-chip {
  min-height: 84px;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid var(--page-line);
  border-radius: 14px;
  background: var(--page-surface);
  color: var(--page-ink);
  cursor: pointer;
  transition: border-color 160ms ease, background-color 160ms ease;
}

.destination-chip.selected {
  border-color: var(--page-accent);
  background: var(--page-accent-tint);
}

.template-copy {
  gap: 4px;
}

.template-copy strong {
  overflow-wrap: anywhere;
  color: var(--page-ink);
  font-size: 14px;
  font-weight: 600;
}

.template-copy small {
  color: var(--page-muted);
  font-size: 12px;
}

.destination-chip > .van-icon {
  color: var(--page-accent);
}

.guide-banner {
  gap: 14px;
  margin-top: 32px;
  padding: 18px;
  border: 1px solid var(--page-line);
  border-radius: 16px;
  background: var(--page-subtle);
}

.guide-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--page-accent-tint);
  color: var(--page-accent);
  font-size: 18px;
}

.guide-copy {
  gap: 3px;
}

.guide-copy strong {
  color: var(--page-ink);
  font-size: 14px;
  font-weight: 600;
}

.guide-copy span {
  color: var(--page-muted);
  font-size: 12px;
}

.guide-banner > button {
  border: 0;
  border-radius: 50%;
  background: var(--page-surface);
  color: var(--page-accent);
  cursor: pointer;
}

:deep(.destination-popup) {
  --page-line: var(--van-border-color, #dfe3df);
  --page-ink: var(--color-ink);
  --page-muted: var(--color-muted);
  --page-quiet: #818982;
  --page-accent: var(--color-green);
  --page-accent-tint: #e9efea;
  padding: 24px;
  background: var(--color-card);
  color: var(--color-ink);
}

:global(:root[data-theme="dark"] .destination-popup) {
  --page-quiet: var(--color-muted);
  --page-accent-tint: #2b342e;
}

.destination-picker-header {
  gap: 16px;
  margin-bottom: 18px;
}

.destination-picker-header h2 {
  color: var(--page-ink);
  font-size: 21px;
  font-weight: 600;
}

.destination-picker-header button,
.destination-search button {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--page-muted);
  cursor: pointer;
}

.destination-search {
  gap: 10px;
  padding: 8px 12px;
  border: 1px solid var(--page-line);
  border-radius: 12px;
  background: var(--page-subtle);
  color: var(--page-muted);
}

.destination-search input {
  height: 38px;
  color: var(--page-ink);
}

.destination-search input::placeholder {
  color: var(--page-quiet);
}

.destination-results {
  margin-top: 12px;
}

.destination-result,
.custom-destination-option {
  gap: 12px;
  padding: 10px 4px;
  color: var(--page-ink);
}

.result-pin {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--page-accent-tint);
  color: var(--page-accent);
}

.result-name {
  gap: 2px;
  font-size: 14px;
  font-weight: 500;
}

.result-name small {
  color: var(--page-muted);
  font-size: 12px;
  font-weight: 400;
}

.result-check {
  color: var(--page-accent);
}

.destination-empty {
  padding: 24px 8px;
  color: var(--page-muted);
}

.custom-destination-option {
  color: var(--page-accent);
}

:global([dir="rtl"] .planner-page) {
  text-align: start;
}

:global([dir="rtl"] .planner-page *) {
  letter-spacing: 0;
}

:global([dir="rtl"] .planner-page .hero-art) {
  right: auto;
  left: 40px;
}

:global([dir="rtl"] .planner-page .field-arrow),
:global([dir="rtl"] .planner-page .assistant-link .van-icon),
:global([dir="rtl"] .planner-page .text-link .van-icon),
:global([dir="rtl"] .planner-page .button-arrow .van-icon),
:global([dir="rtl"] .planner-page .guide-banner > button .van-icon) {
  transform: scaleX(-1);
}

@media (min-width: 768px) {
  .planner-page {
    padding-right: 40px;
    padding-left: 40px;
  }

  .hero {
    min-height: 360px;
    margin-right: -40px;
    margin-left: -40px;
    padding: 48px 40px 40px;
  }

  .hero-copy {
    max-width: 56%;
  }

  .hero-art {
    right: 64px;
    bottom: 40px;
    width: 280px;
    height: 164px;
  }

  .route-card {
    width: 280px;
  }

  .planner-card {
    margin-top: 32px;
    padding: 32px;
  }

  .destination-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  :global([dir="rtl"] .planner-page .hero-art) {
    right: auto;
    left: 64px;
  }
}

@media (min-width: 421px) and (max-width: 767px) {
  .hero {
    display: flex;
    min-height: 312px;
    align-items: center;
    padding: 24px;
  }

  .hero-copy {
    max-width: calc(100% - 184px);
  }

  .hero h1 {
    margin: 12px 0 8px;
    font-size: clamp(28px, 6.5vw, 40px);
    letter-spacing: -1px;
  }

  .hero-copy > p {
    margin-top: 12px;
    font-size: 14px;
  }

  .hero-art {
    top: 50%;
    right: 24px;
    bottom: auto;
    width: 160px;
    height: 128px;
    transform: translateY(-50%);
  }

  .route-card {
    width: 160px;
    min-height: 128px;
    padding: 16px;
  }

  :global([dir="rtl"] .planner-page .hero-art) {
    right: auto;
    left: 24px;
  }
}

@media (max-width: 420px) {
  .planner-page {
    padding-right: 16px;
    padding-left: 16px;
  }

  .hero {
    min-height: 400px;
    margin-right: -16px;
    margin-left: -16px;
    padding: 28px 16px 20px;
  }

  .hero-copy {
    max-width: 100%;
  }

  .hero h1 {
    font-size: 36px;
  }

  .hero-art {
    right: 16px;
    bottom: 40px;
    width: 208px;
    height: 132px;
  }

  .route-card {
    width: 208px;
    min-height: 128px;
    padding: 16px;
    border-radius: 12px;
  }

  :global([dir="rtl"] .planner-page .hero-art) {
    right: auto;
    left: 16px;
  }

  .planner-card {
    padding: 16px;
  }

  .trip-fields {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }

  .trip-field {
    padding: 0 4px;
  }

  .field-divider {
    display: none;
  }

  .destination-list {
    grid-template-columns: 1fr;
  }
}
</style>
