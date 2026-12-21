<script setup>
import { useRoute } from 'vue-router'
import { t } from './i18n'

const route = useRoute();

</script>

<template>
  <router-view />

  <van-tabbar v-if="['home', 'chat', 'profile'].includes(route.name)" route>
    <van-tabbar-item to="/" icon="home-o">{{ t('explore') }}</van-tabbar-item>
    <van-tabbar-item to="/chat" icon="chat-o">{{ t('ask') }}</van-tabbar-item>
    <van-tabbar-item to="/profile" icon="user-o">{{ t('you') }}</van-tabbar-item>
  </van-tabbar>
</template>

<style scoped>
</style>
