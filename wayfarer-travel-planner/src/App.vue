<script setup>
import { useRoute } from 'vue-router'

const route = useRoute();
</script>

<template>
  <router-view />

  <van-tabbar v-if="['home', 'chat', 'profile'].includes(route.name)" route>
    <van-tabbar-item to="/" icon="guide-o">Plan</van-tabbar-item>
    <van-tabbar-item to="/chat" icon="chat-o">Ask</van-tabbar-item>
    <van-tabbar-item to="/profile" icon="user-o">You</van-tabbar-item>
  </van-tabbar>
</template>

<style scoped>
</style>
