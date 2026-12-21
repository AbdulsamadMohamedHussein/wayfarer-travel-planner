<script setup>
import {onMounted, reactive, ref} from 'vue';
import {useRoute, useRouter} from 'vue-router';
import {getTravelRecommend} from '../utils/api';
import SpotItem from '../components/SpotItem.vue';
import BudgetTable from '../components/BudgetTable.vue';
import { t } from '../i18n';

const loading = ref(false);
const errorMsg = ref('');
const router = useRouter();
const route = useRoute();
const tripData = ref(null);
const activeDays = ref([]);

const goToChat = () => {
  router.push({name: 'chat'});
}

const goBack = () => {
  router.back();
}

const formData = reactive({
    city: '',
    budget: null,
    days: null
});

onMounted(() => {
  console.log(route.query);
  formData.city = route.query.city;
  formData.budget = route.query.budget;
  formData.days = route.query.days;
  fetchRecommend();
});

const fetchRecommend = async () => {
  loading.value = true;
  errorMsg.value = '';
  try {
    const res = await getTravelRecommend({
      city: formData.city,
      budget: Number(formData.budget),
      days: Number(formData.days)
    })||{};
    if (res.success && res.data) {
      tripData.value = res.data;
    } else {
      errorMsg.value = res.message || t('recommendationsError');
    }
    console.log(res);
    loading.value = false;
  } catch (error) {
    console.error(error);
    const status = error?.response?.status;
    errorMsg.value = status
      ? `${t('recommendationsError')} (HTTP ${status})`
      : t('recommendationsError');
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class = "page-container">
    <van-nav-bar :title="t('detail')" left-arrow @click-left="goBack" />
    <div class="page-content">
      <div class="loading-container" v-if="loading" >
        <van-loading size="48" type="spinner" :text="t('thinking')" style="margin-top: 20px;" />
      </div>
      <div class="empty-container" v-else-if="errorMsg">
        <van-empty :description="errorMsg" />
        <van-button type="primary" @click="fetchRecommend">{{ t('retry') }}</van-button>
        <br><br>
        <van-button type="primary" @click="goBack">{{ t('back') }}</van-button>
      </div>
      <template v-else-if="tripData && tripData.success === true">
        <div class="card overview-card">
          <div class="trip-header">
            <h2>{{ tripData.city }}  {{ tripData.days }} {{ t('days') }}</h2>
            <div class="trip-budget">
              {{ t('budget') }}:  {{ tripData.totalBudget }} CNY
            </div>
          </div>
        </div>
        <van-collapse class="trip-collapse" v-model="activeDays">
          <van-collapse-item v-for = "day in tripData.dailyItinerary" :key="day.day"
          :title="`${t('day')} ${day.day}`" :name="day.day">
            <div class="day-schedule">
              <div class="schedule-section">
                <div class="section-label morning">{{ t('morning') }}</div>
                <SpotItem :data="day.morning" />
              </div>
              <div class="schedule-section">
                <div class="section-label afternoon">{{ t('afternoon') }}</div>
                <SpotItem :data="day.afternoon" />
              </div>
              <div class="schedule-section">
                <div class="section-label evening">{{ t('evening') }}</div>
                <SpotItem :data="day.evening" />
              </div>
            </div>
          </van-collapse-item>
        </van-collapse>
        <div class="card budget-card" v-if="tripData.budgetBreakdown">
          <div class="section-title">
            <h2>{{ t('budgetBreakdown') }}</h2>
            <BudgetTable :data="tripData.budgetBreakdown" :total="tripData.totalBudget" />
          </div>
        </div>
        <div class="card tips-card" v-if="tripData.tips&&tripData.tips.length">
          <div class="section-title">
            <h2>{{ t('tips') }}</h2>
          </div>
          <ul class="tips-list">
            <li v-for="(tip,index) in tripData.tips" :key="index"> {{ tip }}</li>
          </ul>
        </div>
        <div class="card warnings-card" v-if="tripData.warnings&&tripData.warnings.length">
          <div class="section-title">
            <h2>{{ t('warnings') }}</h2>
          </div>
          <ul class="warnings-list">
            <li v-for="(warning,index) in tripData.warnings" :key="index"> {{ warning }}</li>
          </ul>
        </div>
      </template>
    </div>
    <div class="detail-footer" v-if="tripData&&tripData.success !== false">
      <van-button type="primary" @click="goToChat" size="large">{{ t('consult') }}</van-button>
    </div>
  </div>
</template>

<style scoped>
.page-container {
    min-height: 100vh;
    background-color: #f5f5f5;
    padding-bottom: 70px;
}
.card {
    background-color: #fff;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
.section-title {
    font-size: 18px;
    font-weight: 600;
    color: #323233;
    margin-bottom: 12px;
}
.page-content {
    padding: 16px;
}
.overview-card {
  margin-bottom: 16px;
}

.trip-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.trip-header h2 {
  font-size: 20px;
  color: #323233;
  margin: 0;
}

.trip-budget {
  font-size: 16px;
  color: #ee0a24;
  font-weight: 600;
}

.trip-collapse {
  margin-bottom: 16px;
}

.day-schedule {
  padding: 8px 0;
}

.schedule-section {
  margin-bottom: 16px;
}

.schedule-section:last-child {
  margin-bottom: 0;
}

.section-label {
  font-size: 14px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin-bottom: 8px;
}

.section-label.morning {
  background: #fff7e6;
  color: #fa8c16;
}

.section-label.afternoon {
  background: #e6f7ff;
  color: #1890ff;
}

.section-label.evening {
  background: #f6ffed;
  color: #52c41a;
}

.budget-card,
.tips-card,
.warnings-card {
  margin-bottom: 16px;
}

.tips-list,
.warnings-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tips-list li,
.warnings-list li {
  padding: 8px 0;
  color: #666;
  font-size: 14px;
  border-bottom: 1px solid #f5f5f5;
}

.tips-list li:last-child,
.warnings-list li:last-child {
  border-bottom: none;
}

.detail-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  max-width: 750px;
  margin: 0 auto;
}

.error-card {
  text-align: center;
  padding: 40px 16px;
}

:global([data-theme="dark"] .page-container) {
  background: #111a22;
  color: #e9f1f3;
}

:global([data-theme="dark"] .card),
:global([data-theme="dark"] .detail-footer) {
  background: #1b2731;
  color: #e9f1f3;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
}

:global([data-theme="dark"] .section-title),
:global([data-theme="dark"] .trip-header h2) {
  color: #e9f1f3;
}

:global([data-theme="dark"] .tips-list li),
:global([data-theme="dark"] .warnings-list li) {
  border-color: #354550;
  color: #c2d0d5;
}

:global([data-theme="dark"] .section-label.morning) {
  background: #3b3020;
  color: #f0bf78;
}

:global([data-theme="dark"] .section-label.afternoon) {
  background: #203442;
  color: #8bc7e8;
}

:global([data-theme="dark"] .section-label.evening) {
  background: #27382b;
  color: #a4d388;
}
</style>
