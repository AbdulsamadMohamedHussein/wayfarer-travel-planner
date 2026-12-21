// Curated Nairobi price data, in Kenyan shillings (KES).
// All figures are indicative estimates for budgeting, not quotes. Update them
// here as prices change; the whole app reads from this file.

export const USD_RATE = 129 // fixed reference rate, not live FX

export const PRICE_NOTE =
  'Indicative 2026 estimates for budgeting only. Park fees, hotel rates and fares change — confirm before you book.'

export const STYLES = [
  {
    id: 'budget',
    name: 'Backpacker',
    tagline: 'Hostels, matatus, street food',
    icon: 'gold-coin-o',
  },
  {
    id: 'mid',
    name: 'Mid-range',
    tagline: '3-star hotel, Bolt rides, cafés',
    icon: 'star-o',
  },
  {
    id: 'comfort',
    name: 'Comfort',
    tagline: '4–5 star, private drivers, fine dining',
    icon: 'diamond-o',
  },
]

// nightly.budget is per bed (dorm or guesthouse single);
// nightly.mid and nightly.comfort are per double room.
// food and transport are area multipliers applied to the daily allowances.
export const NEIGHBOURHOODS = [
  {
    id: 'cbd',
    name: 'Nairobi CBD',
    blurb: 'Cheapest beds, noisiest streets, walk to the markets',
    nightly: { budget: 1400, mid: 4200, comfort: 9500 },
    food: 0.85,
    transport: 0.9,
  },
  {
    id: 'westlands',
    name: 'Westlands',
    blurb: 'Nightlife, malls and offices; easy Bolt access',
    nightly: { budget: 1900, mid: 7200, comfort: 17000 },
    food: 1.15,
    transport: 1.05,
  },
  {
    id: 'kilimani',
    name: 'Kilimani',
    blurb: 'Serviced apartments and the best café strip',
    nightly: { budget: 1800, mid: 6600, comfort: 14500 },
    food: 1.08,
    transport: 1,
  },
  {
    id: 'lavington',
    name: 'Lavington',
    blurb: 'Quiet, leafy, close to the malls on James Gichuru',
    nightly: { budget: 2000, mid: 7000, comfort: 15500 },
    food: 1.1,
    transport: 1.1,
  },
  {
    id: 'upperhill',
    name: 'Upper Hill',
    blurb: 'Business district; good value at weekends',
    nightly: { budget: 1700, mid: 5800, comfort: 12000 },
    food: 0.95,
    transport: 0.95,
  },
  {
    id: 'parklands',
    name: 'Parklands',
    blurb: 'Indian and Swahili food, short hop to Westlands',
    nightly: { budget: 1600, mid: 5200, comfort: 10500 },
    food: 0.95,
    transport: 0.95,
  },
  {
    id: 'karen',
    name: 'Karen',
    blurb: 'Garden lodges near the elephant orphanage and Giraffe Centre',
    nightly: { budget: 2200, mid: 8800, comfort: 23000 },
    food: 1.2,
    transport: 1.25,
  },
  {
    id: 'gigiri',
    name: 'Gigiri / Runda',
    blurb: 'Embassy belt, forest air, furthest from the centre',
    nightly: { budget: 2400, mid: 9500, comfort: 25000 },
    food: 1.25,
    transport: 1.3,
  },
  {
    id: 'ngongroad',
    name: 'Ngong Road',
    blurb: 'Mid-price guesthouses, near the arboretum',
    nightly: { budget: 1500, mid: 4600, comfort: 9800 },
    food: 0.9,
    transport: 1,
  },
  {
    id: 'thikaroad',
    name: 'Thika Road',
    blurb: 'Student-priced beds with a long commute',
    nightly: { budget: 1200, mid: 3600, comfort: 7200 },
    food: 0.82,
    transport: 1.15,
  },
]

// Daily allowance per person, before the area multiplier.
export const DAILY_ALLOWANCE = {
  budget: { food: 1100, transport: 220, activities: 700 },
  mid: { food: 2900, transport: 700, activities: 2400 },
  comfort: { food: 6200, transport: 1900, activities: 5200 },
}

// One-way airport transfer for the whole party. Mid-range assumes a ride-hail
// (Bolt/Uber), which lands under the private-transfer rates.
export const AIRPORT_TRANSFER = {
  budget: { basis: 'person', amount: 350 },
  mid: { basis: 'vehicle', amount: 2400 },
  comfort: { basis: 'vehicle', amount: 4800 },
}

export const DAY_CAR_HIRE = 9000 // driver and fuel, full day, up to 4 people
export const PARK_ENTRY = 5600 // Nairobi National Park, non-resident adult
export const GAME_DRIVE_VEHICLE = 8000
export const NAIVASHA_BOAT = 2500

export const SHOPPING_OPTIONS = [0, 3000, 8000, 15000, 30000]

export const BUFFER_OPTIONS = [0, 10, 15, 20]

export const INTENSITY_STEPS = [
  { label: 'Slow', detail: 'One outing a day', multiplier: 0.6 },
  { label: 'Relaxed', detail: 'One or two stops', multiplier: 0.85 },
  { label: 'Balanced', detail: 'Two or three stops', multiplier: 1 },
  { label: 'Busy', detail: 'Three or four stops', multiplier: 1.3 },
  { label: 'Packed', detail: 'Every hour planned', multiplier: 1.6 },
]

export const FOOD_STEPS = [
  { label: 'Street food', detail: 'Kibandas and nyama choma joints', multiplier: 0.7 },
  { label: 'Local cafés', detail: 'Chapati, pilau, coffee', multiplier: 0.9 },
  { label: 'Mixed', detail: 'Local lunches, one good dinner', multiplier: 1 },
  { label: 'Restaurants', detail: 'Mostly sit-down meals', multiplier: 1.3 },
  { label: 'Fine dining', detail: 'Hotel and upmarket restaurants', multiplier: 1.7 },
]

// Costs in KES, per person unless marked.
export const DISH_PRICES = [
  { name: 'Chai and mandazi', amount: 70, where: 'Any kiosk, morning' },
  { name: 'Chapati', amount: 30, where: 'Ubiquitous at lunch' },
  { name: 'Ugali with sukuma wiki', amount: 180, where: 'Kibanda lunch' },
  { name: 'Pilau plate', amount: 350, where: 'Parklands and Eastleigh' },
  { name: 'Nyama choma, quarter kilo', amount: 450, where: 'Local butcheries' },
  { name: 'Samosa', amount: 60, where: 'Street corner snack' },
  { name: 'Mutura', amount: 100, where: 'Evening grill' },
  { name: 'Café breakfast', amount: 750, where: 'Kilimani and Westlands' },
  { name: 'Mid-range main course', amount: 1200, where: 'Sit-down restaurant' },
  { name: 'Tusker beer', amount: 300, where: 'Bar, 500ml' },
  { name: 'Bottled water, 1 litre', amount: 100, where: 'Supermarket' },
]

export const TRANSPORT_FARES = [
  { name: 'Matatu ride, city route', amount: 100, where: 'KES 80–150 by distance' },
  { name: 'Boda boda, short hop', amount: 150, where: 'Agree the fare first' },
  { name: 'Bolt across town', amount: 550, where: 'KES 350–900, more at peak' },
  { name: 'Bolt from JKIA to Westlands', amount: 2200, where: 'KES 1,200–3,000 incl. Expressway toll' },
  { name: 'Car with driver, full day', amount: 9000, where: 'Split between four' },
]

export const ATTRACTIONS = [
  { name: 'Nairobi National Park', amount: 5600, area: 'South of the city', note: 'Non-resident entry; game drive vehicle extra' },
  { name: 'Sheldrick elephant orphanage', amount: 1950, area: 'Karen', note: 'Book ahead, one-hour visiting slot' },
  { name: 'Giraffe Centre', amount: 2000, area: 'Langata', note: 'Non-resident adult' },
  { name: 'Karen Blixen Museum', amount: 1600, area: 'Karen', note: 'Guided house tour' },
  { name: 'Nairobi National Museum', amount: 1500, area: 'Museum Hill', note: 'Add the snake park for less' },
  { name: 'Karura Forest', amount: 650, area: 'Limuru Road', note: 'Entry, walks and waterfall' },
  { name: 'Bomas of Kenya', amount: 1200, area: 'Langata', note: 'Dance show in the afternoon' },
  { name: 'Nairobi Safari Walk', amount: 3300, area: 'Langata', note: 'Boardwalk over the park' },
  { name: 'KICC rooftop', amount: 500, area: 'CBD', note: 'City views, 27th floor' },
  { name: 'Ngong Hills hike', amount: 1200, area: 'Ngong', note: 'Half-day ridge walk' },
  { name: "Hell's Gate day trip", amount: 4000, area: 'Naivasha', note: 'Entry plus a full day out' },
  { name: 'Maasai Market', amount: 0, area: 'Rotates by day', note: 'Free entry, crafts negotiable' },
]

export const SAVING_TIPS = [
  'Pay with M-Pesa everywhere you can, but keep KES 1,000–2,000 in small notes for matatus and markets.',
  'Agree the fare before you board a boda boda or matatu. The price is a negotiation, not a meter.',
  'Eat where the drivers eat: a kibanda lunch costs a tenth of a mall restaurant for the same food.',
  'Do your own game drive with a hired car if you are three or four travellers — it undercuts a tour operator.',
  'Book the elephant orphanage online ahead of time; walk-in slots are limited and resale prices are higher.',
  'Group your days by area. Karen and Langata in one day saves two cross-city rides.',
  'Ask for non-resident versus resident park rates, and whether fees are quoted in USD or KES.',
  'Buy bottled or filtered water in bulk from a supermarket instead of single bottles at cafés.',
  'Avoid travelling 7–9am and 5–8pm, when a 20-minute ride becomes an hour of paid waiting.',
  'A Safaricom tourist SIM at the airport pays for itself in data within two days.',
  'Haggle at the Maasai Market from about half the first price, politely and with a smile.',
  'Many museums are free or discounted on the last Tuesday of the month.',
]

export const ASSUMPTIONS = [
  'Prices are per person unless the line says vehicle or group.',
  'Accommodation is priced per bed for Backpacker stays and per double room for Mid-range and Comfort.',
  'International flights, visas and travel insurance are not included.',
  'Park and museum fees use non-resident adult rates; children often pay less.',
  'Restaurant bills assume VAT is already included; tipping is shown separately in the tips.',
]

export const TRIP_TEMPLATES = [
  { id: 'weekend', label: 'Weekend', days: 2, travellers: 2, style: 'mid', area: 'westlands' },
  { id: 'classic', label: 'Classic week', days: 5, travellers: 1, style: 'mid', area: 'kilimani' },
  { id: 'safari', label: 'Safari starter', days: 4, travellers: 2, style: 'comfort', area: 'karen' },
  { id: 'long', label: 'Two weeks', days: 14, travellers: 1, style: 'budget', area: 'cbd' },
]
