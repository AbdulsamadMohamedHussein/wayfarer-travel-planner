<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { showToast } from 'vant'
import { useRouter } from 'vue-router'
import { auth } from '../firebase'
import { languages, language, setLanguage, t } from '../i18n'

const router = useRouter()
const authUser = ref(null)
const unsubscribe = onAuthStateChanged(auth, (user) => {
  authUser.value = user
}, (error) => {
  console.error('Firebase authentication state could not be loaded:', error)
  showToast(t('authUnexpectedError'))
})

onUnmounted(unsubscribe)

// Username-only accounts carry a private placeholder address that must stay hidden.
const recoveryEmail = computed(() => {
  const address = authUser.value?.email || ''
  return address.endsWith('@users.nairobi-budget.app') ? '' : address
})

const handleSignOut = async () => {
  try {
    await signOut(auth)
    await router.replace('/')
  } catch (error) {
    console.error('Firebase sign-out failed:', error)
    showToast(t('authUnexpectedError'))
  }
}

const startAnotherAccount = async () => {
  try {
    await signOut(auth)
  } catch (error) {
    console.error('Firebase sign-out failed:', error)
  }
  router.push('/signup')
}

</script>

<template>
  <main class="settings-page">
    <header class="settings-header">
      <img class="settings-mark" src="../assets/logo.svg" alt="" width="43" height="43" />
      <div class="settings-copy">
        <p class="settings-eyebrow">NAIROBI BUDGET</p>
        <h1>{{ t('you') }}</h1>
        <p class="settings-intro">{{ t('profileIntro') }}</p>
      </div>
      <nav class="desk-nav profile-nav" aria-label="Main">
        <router-link to="/" class="desk-nav-link">Plan</router-link>
        <router-link v-if="authUser" to="/chat" class="desk-nav-link">Ask the guide</router-link>
      </nav>
    </header>

    <section class="account-card" aria-labelledby="account-title">
      <div class="account-icon"><van-icon :name="authUser ? 'user-o' : 'add-o'" /></div>
      <div class="account-copy">
        <h2 id="account-title">{{ t('accountTitle') }}</h2>
        <p v-if="authUser">{{ t('accountSignedIn') }} {{ authUser.displayName || authUser.email }}</p>
        <p v-if="recoveryEmail" class="account-mail">{{ recoveryEmail }}</p>
        <p v-if="!authUser">{{ t('accountDescription') }}</p>
      </div>
      <div v-if="authUser" class="account-actions">
        <button class="account-action" type="button" @click="handleSignOut">
          {{ t('accountSignOut') }}
        </button>
        <button class="account-action account-action-ghost" type="button" @click="startAnotherAccount">
          {{ t('accountCreateAnother') }}
        </button>
      </div>
      <div v-else class="account-actions">
        <button class="account-action account-action-primary" type="button" @click="router.push('/signup')">
          {{ t('accountCreate') }}
        </button>
        <button
          class="account-action account-action-ghost"
          type="button"
          @click="router.push({ path: '/signup', query: { mode: 'signin' } })"
        >
          {{ t('authSignInButton') }}
        </button>
      </div>
    </section>

    <section class="settings-card" aria-labelledby="language-title">
      <div class="settings-section-icon"><van-icon name="guide-o" /></div>
      <div class="settings-section-copy">
        <h2 id="language-title">{{ t('language') }}</h2>
        <p>{{ t('saved') }}</p>
      </div>
      <select
        :value="language"
        class="language-select"
        :aria-label="t('language')"
        @change="setLanguage($event.target.value)"
      >
        <option v-for="item in languages" :key="item.code" :value="item.code">
          {{ item.name }}
        </option>
      </select>
    </section>

  </main>
</template>

<style scoped>
.settings-page {
  min-height: 100vh;
  padding: 30px 22px 90px;
  background: #f7f8f4;
  color: #23352e;
}

.settings-header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 22px;
}

.settings-mark,
.settings-section-icon {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  background: #e8f1e8;
  color: #347352;
}

.settings-mark {
  width: 43px;
  height: 43px;
  border-radius: 10px;
}

.settings-copy {
  padding-top: 1px;
}

.settings-eyebrow {
  margin: 0;
  color: #7d8b80;
  font-size: 9px;
  font-weight: 750;
  letter-spacing: 1.4px;
}

.settings-copy h1 {
  margin: 2px 0 0;
  color: #23352e;
  font-size: 25px;
  font-weight: 650;
  letter-spacing: -0.8px;
}

.settings-intro {
  margin: 4px 0 0;
  color: #78837c;
  font-size: 12px;
}

.settings-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 13px;
  border: 1px solid #e8ece8;
  border-radius: 8px;
  background: #fff;
}

.account-card {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  padding: 14px 13px;
  border: 1px solid #e8ece8;
  border-radius: 8px;
  background: #fff;
}

.account-icon {
  display: grid;
  width: 37px;
  height: 37px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 8px;
  background: #e8f1e8;
  color: #347352;
  font-size: 17px;
}

.account-copy {
  min-width: 0;
  flex: 1;
}

.account-copy h2 {
  margin: 0;
  color: #283a31;
  font-size: 13px;
  font-weight: 650;
}

.account-copy p {
  overflow-wrap: anywhere;
  margin: 3px 0 0;
  color: #929e95;
  font-size: 9px;
  line-height: 1.45;
}

.account-copy .account-mail {
  color: #7d8b80;
}

.account-action {
  max-width: 125px;
  padding: 8px 10px;
  border: 1px solid #dfe9df;
  border-radius: 7px;
  background: #f5f8f2;
  color: #28745a;
  font-size: 10px;
  font-weight: 700;
}

.account-actions {
  display: grid;
  flex: 0 0 auto;
  gap: 6px;
}

.account-action-ghost {
  border-color: transparent;
  background: transparent;
  color: #7d8b80;
}

.account-action-primary {
  border-color: transparent;
  background: #28745a;
  color: #fff;
}

.settings-section-icon {
  width: 37px;
  height: 37px;
  border-radius: 8px;
  font-size: 17px;
}

.settings-section-copy {
  min-width: 0;
  flex: 1;
}

.settings-section-copy h2 {
  margin: 0;
  color: #283a31;
  font-size: 13px;
  font-weight: 650;
}

.settings-section-copy p {
  margin: 2px 0 0;
  color: #929e95;
  font-size: 9px;
}

.language-select {
  max-width: 118px;
  padding: 8px 24px 8px 9px;
  border: 1px solid #e5ebe5;
  border-radius: 9px;
  background: #fbfcfa;
  color: #354a3c;
  font-size: 11px;
}

@media (min-width: 500px) {
  .settings-page {
    padding-right: 28px;
    padding-left: 28px;
  }
}

@media (min-width: 960px) {
  .settings-page {
    max-width: 780px;
    margin: 0 auto;
    padding: 44px 32px 96px;
    background: transparent;
  }

  .settings-header {
    align-items: center;
    margin-bottom: 28px;
  }

  .profile-nav {
    margin-left: auto;
  }

  .settings-mark {
    width: 48px;
    height: 48px;
    border-radius: 12px;
  }

  .settings-eyebrow {
    font-size: 11px;
    letter-spacing: 1.8px;
  }

  .settings-copy h1 {
    font-size: 30px;
  }

  .settings-intro {
    font-size: 14px;
  }

  .account-card,
  .settings-card {
    gap: 16px;
    padding: 18px 20px;
    border-radius: 14px;
  }

  .account-card {
    margin-bottom: 14px;
  }

  .account-copy h2,
  .settings-section-copy h2 {
    font-size: 15.5px;
  }

  .account-copy p,
  .settings-section-copy p {
    font-size: 12.5px;
  }

  .account-action {
    max-width: none;
    padding: 10px 16px;
    border-radius: 9px;
    font-size: 12.5px;
  }

  .account-icon,
  .settings-section-icon {
    width: 44px;
    height: 44px;
    border-radius: 11px;
    font-size: 19px;
  }

  .language-select {
    max-width: 160px;
    padding: 10px 30px 10px 12px;
    font-size: 13px;
  }
}

:global([data-theme="dark"] .settings-page) {
  background: #111a22;
  color: #e9f1f3;
}

:global([data-theme="dark"] .settings-copy h1),
:global([data-theme="dark"] .settings-section-copy h2) {
  color: #e9f1f3;
}

:global([data-theme="dark"] .settings-card),
:global([data-theme="dark"] .account-card) {
  border-color: #354550;
  background: #1b2731;
  color: #d4e0e3;
}

:global([data-theme="dark"] .settings-mark),
:global([data-theme="dark"] .settings-section-icon),
:global([data-theme="dark"] .account-icon) {
  background: #263e43;
  color: #74c8bd;
}

:global([data-theme="dark"] .language-select) {
  border-color: #405660;
  background: #111a22;
  color: #e9f1f3;
}

:global([data-theme="dark"] .settings-intro),
:global([data-theme="dark"] .settings-section-copy p),
:global([data-theme="dark"] .account-copy p) {
  color: #9aadb4;
}

:global([data-theme="dark"] .account-copy h2) {
  color: #e9f1f3;
}

:global([data-theme="dark"] .account-action) {
  border-color: #405660;
  background: #263943;
  color: #74c8bd;
}
</style>
