<template>
  <div class="budget-table">
    <van-cell-group :border="false">
      <van-cell
        v-for="(value, key) in budgetItems"
        :key="key"
        :title="getLabel(key)"
        :value="formatCurrency(value)"
        :border="false"
      />
    </van-cell-group>
    <div class="budget-total">
      <span>{{ t('total') }}</span>
      <span class="total-amount">{{ formatCurrency(total) }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { language, t } from '../i18n'

const props = defineProps({
  data: {
    type: Object,
    default: () => ({})
  },
  total: {
    type: [Number, String],
    default: 0
  }
})

const budgetItems = computed(() => {
  return {
    accommodation: props.data.accommodation || 0,
    food: props.data.food || 0,
    transportation: props.data.transportation || 0,
    tickets: props.data.tickets || 0,
    other: props.data.other || 0
  }
})

const getLabel = (key) => {
  return t(key)
}

const formatCurrency = (value) => new Intl.NumberFormat(language.value, {
  style: 'currency',
  currency: 'CNY',
  maximumFractionDigits: 0
}).format(Number(value) || 0)
</script>

<style scoped>
.budget-table {
  margin-top: 8px;
}

.budget-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #f7f8fa;
  border-radius: 8px;
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
}

.total-amount {
  color: #ee0a24;
  font-size: 18px;
}

:global([data-theme="dark"] .budget-total) {
  background: #263943;
  color: #e9f1f3;
}

:global([data-theme="dark"] .budget-table .van-cell) {
  background: #1b2731;
  color: #e9f1f3;
}
</style>