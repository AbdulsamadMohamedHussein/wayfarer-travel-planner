<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  createUserWithEmailAndPassword,
  FacebookAuthProvider,
  GoogleAuthProvider,
  OAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect
} from 'firebase/auth'
import { auth } from '../firebase'
import { t } from '../i18n'

const router = useRouter()
const route = useRoute()
const mode = ref(route.query.mode === 'signin' ? 'signin' : 'signup')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const submitting = ref(false)
const errorMessage = ref('')

const firebaseErrorKeys = {
  'auth/email-already-in-use': 'authEmailInUse',
  'auth/invalid-email': 'authInvalidEmail',
  'auth/weak-password': 'authWeakPassword',
  'auth/invalid-credential': 'authInvalidCredentials',
  'auth/user-not-found': 'authInvalidCredentials',
  'auth/wrong-password': 'authInvalidCredentials',
  'auth/operation-not-allowed': 'authProviderDisabled',
  'auth/unauthorized-domain': 'authUnauthorizedDomain',
  'auth/network-request-failed': 'authNetworkError',
  'auth/internal-error': 'authNetworkError',
  'auth/account-exists-with-different-credential': 'authAccountExists',
  'auth/popup-closed-by-user': 'authPopupClosed'
}

const createProvider = (providerName) => {
  if (providerName === 'google') {
    const provider = new GoogleAuthProvider()
    provider.setCustomParameters({ prompt: 'select_account' })
    return provider
  }
  if (providerName === 'facebook') {
    const provider = new FacebookAuthProvider()
    provider.addScope('email')
    return provider
  }
  const provider = new OAuthProvider('apple.com')
  provider.addScope('email')
  provider.addScope('name')
  return provider
}

const signInWithProvider = async (providerName) => {
  errorMessage.value = ''
  submitting.value = true
  try {
    await signInWithPopup(auth, createProvider(providerName))
    await router.replace('/profile')
  } catch (error) {
    if (error.code === 'auth/popup-blocked') {
      try {
        await signInWithRedirect(auth, createProvider(providerName))
        return
      } catch (redirectError) {
        console.error('Firebase social sign-in redirect failed:', redirectError)
        errorMessage.value = t(firebaseErrorKeys[redirectError.code] || 'authUnexpectedError')
      }
    } else {
      if (!firebaseErrorKeys[error.code]) console.error('Firebase social sign-in failed:', error)
      errorMessage.value = t(firebaseErrorKeys[error.code] || 'authUnexpectedError')
    }
  } finally {
    submitting.value = false
  }
}

const submit = async () => {
  errorMessage.value = ''
  if (mode.value === 'signup' && password.value !== confirmPassword.value) {
    errorMessage.value = t('authPasswordMismatch')
    return
  }

  submitting.value = true
  try {
    const normalizedEmail = email.value.trim()
    if (mode.value === 'signup') {
      await createUserWithEmailAndPassword(auth, normalizedEmail, password.value)
    } else {
      await signInWithEmailAndPassword(auth, normalizedEmail, password.value)
    }
    await router.replace('/profile')
  } catch (error) {
    if (!firebaseErrorKeys[error.code]) console.error('Firebase authentication failed:', error)
    errorMessage.value = t(firebaseErrorKeys[error.code] || 'authUnexpectedError')
  } finally {
    submitting.value = false
  }
}

const toggleMode = () => {
  mode.value = mode.value === 'signup' ? 'signin' : 'signup'
  errorMessage.value = ''
}
</script>

<template>
  <main class="auth-page">
    <header class="auth-header">
      <button class="auth-back" type="button" :aria-label="t('back')" @click="router.push('/')">
        <van-icon name="arrow-left" />
      </button>
      <a class="auth-brand" href="/" @click.prevent="router.push('/')">
        <span class="auth-mark"><van-icon name="guide-o" /></span>
        <span>wayfarer<span class="brand-period">.</span></span>
      </a>
    </header>

    <section class="auth-card">
      <div class="auth-icon"><van-icon name="user-o" /></div>
      <p class="auth-eyebrow">{{ t('authEyebrow') }}</p>
      <h1>{{ mode === 'signup' ? t('authCreateTitle') : t('authSignInTitle') }}</h1>
      <p class="auth-description">{{ t('authDescription') }}</p>

      <div class="social-auth">
        <button type="button" class="social-button" :disabled="submitting" @click="signInWithProvider('google')">
          <span class="social-mark google-mark" aria-hidden="true">G</span>
          <span>{{ t('authContinueGoogle') }}</span>
        </button>
        <button type="button" class="social-button" :disabled="submitting" @click="signInWithProvider('apple')">
          <span class="social-mark apple-mark" aria-hidden="true">A</span>
          <span>{{ t('authContinueApple') }}</span>
        </button>
        <button type="button" class="social-button" :disabled="submitting" @click="signInWithProvider('facebook')">
          <span class="social-mark facebook-mark" aria-hidden="true">f</span>
          <span>{{ t('authContinueFacebook') }}</span>
        </button>
      </div>
      <div class="auth-divider"><span>{{ t('authOrEmail') }}</span></div>

      <form class="auth-form" @submit.prevent="submit">
        <label>
          <span>{{ t('authEmail') }}</span>
          <input
            v-model="email"
            type="email"
            autocomplete="email"
            :placeholder="t('authEmailPlaceholder')"
            required
          />
        </label>
        <label>
          <span>{{ t('authPassword') }}</span>
          <input
            v-model="password"
            :autocomplete="mode === 'signup' ? 'new-password' : 'current-password'"
            type="password"
            minlength="6"
            :placeholder="t('authPasswordPlaceholder')"
            required
          />
        </label>
        <label v-if="mode === 'signup'">
          <span>{{ t('authConfirmPassword') }}</span>
          <input
            v-model="confirmPassword"
            type="password"
            autocomplete="new-password"
            minlength="6"
            :placeholder="t('authConfirmPassword')"
            required
          />
        </label>

        <p v-if="errorMessage" class="auth-error" role="alert">{{ errorMessage }}</p>
        <button class="auth-submit" type="submit" :disabled="submitting">
          {{ submitting ? t('authWorking') : mode === 'signup' ? t('authCreateButton') : t('authSignInButton') }}
          <van-icon v-if="!submitting" name="arrow" />
        </button>
      </form>

      <p class="auth-switch">
        {{ mode === 'signup' ? t('authHaveAccount') : t('authNeedAccount') }}
        <button type="button" @click="toggleMode">
          {{ mode === 'signup' ? t('authSignInButton') : t('authCreateButton') }}
        </button>
      </p>
      <p class="auth-footer"><van-icon name="shield-o" /> {{ t('authFirebaseNote') }}</p>
    </section>
  </main>
</template>

<style scoped>
.auth-page {
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  min-height: 100vh;
  margin: 0;
  padding: 0 20px 34px;
  background: #f7f8f4;
  color: #23352e;
}

.auth-header {
  display: flex;
  max-width: 430px;
  height: 66px;
  align-items: center;
  gap: 12px;
  margin: 0 auto;
}

.auth-back {
  display: grid;
  width: 34px;
  height: 34px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid #e6ebe5;
  border-radius: 11px;
  background: #fff;
  color: #496052;
  cursor: pointer;
}

.auth-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #23352e;
  font-size: 18px;
  font-weight: 750;
  letter-spacing: -0.5px;
  text-decoration: none;
}

.auth-mark {
  display: grid;
  width: 29px;
  height: 29px;
  place-items: center;
  border-radius: 10px 10px 10px 4px;
  background: #28745a;
  color: #fff;
}

.brand-period {
  color: #ef9b69;
}

.auth-card {
  max-width: 410px;
  margin: clamp(16px, 6vh, 52px) auto 0;
  padding: 28px 28px 22px;
  border: 1px solid #e7ece6;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 14px 36px rgba(35, 53, 46, 0.07);
}

.auth-icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 13px;
  background: #e8f1e8;
  color: #347352;
  font-size: 19px;
}

.auth-eyebrow {
  margin: 19px 0 4px;
  color: #78877c;
  font-size: 9px;
  font-weight: 750;
  letter-spacing: 1.3px;
}

.auth-card h1 {
  margin: 0;
  color: #23352e;
  font-size: 26px;
  font-weight: 650;
  letter-spacing: -0.9px;
  line-height: 1.2;
}

.auth-description {
  margin: 8px 0 19px;
  color: #718077;
  font-size: 12px;
  line-height: 1.6;
}

.social-auth {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
}

.social-button {
  display: flex;
  width: 100%;
  min-height: 43px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 1px solid #e2e8e2;
  border-radius: 10px;
  background: #fff;
  color: #34483b;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.social-button:hover:not(:disabled) {
  border-color: #b7cbb8;
  background: #fbfcfa;
}

.social-button:disabled,
.auth-submit:disabled {
  opacity: 0.6;
  cursor: wait;
}

.social-mark {
  display: grid;
  width: 20px;
  height: 20px;
  place-items: center;
  font-family: Arial, sans-serif;
  font-size: 16px;
  font-weight: 750;
}

.google-mark {
  color: #4285f4;
}

.apple-mark {
  color: #111;
  font-size: 12px;
}

.facebook-mark {
  border-radius: 50%;
  background: #1877f2;
  color: #fff;
  font-size: 15px;
}

.auth-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 18px 0;
  color: #929e95;
  font-size: 10px;
}

.auth-divider::before,
.auth-divider::after {
  height: 1px;
  flex: 1;
  background: #e8ece8;
  content: "";
}

.auth-form,
.auth-form label {
  display: grid;
  gap: 7px;
}

.auth-form {
  gap: 13px;
}

.auth-form label > span {
  color: #405348;
  font-size: 11px;
  font-weight: 650;
}

.auth-form input {
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid #e3e9e3;
  border-radius: 10px;
  outline: none;
  background: #fbfcfa;
  color: #283a31;
  font: inherit;
  font-size: 13px;
}

.auth-form input:focus {
  border-color: #83aa8d;
  box-shadow: 0 0 0 3px rgba(52, 115, 82, 0.1);
}

.auth-error {
  margin: 0;
  padding: 9px 10px;
  border: 1px solid #f1d5ce;
  border-radius: 9px;
  background: #fff7f4;
  color: #a53d32;
  font-size: 11px;
  line-height: 1.5;
}

.auth-submit {
  display: flex;
  min-height: 46px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 2px;
  border: 0;
  border-radius: 10px;
  background: #28745a;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.auth-submit:hover:not(:disabled) {
  background: #205d47;
}

.auth-switch {
  margin: 16px 0 0;
  color: #718077;
  text-align: center;
  font-size: 11px;
}

.auth-switch button {
  padding: 3px 4px;
  border: 0;
  background: transparent;
  color: #28745a;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.auth-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 16px 0 0;
  color: #8a978e;
  font-size: 9px;
  text-align: center;
}

:global([data-theme="dark"] .auth-page) {
  background: #121a16;
  color: #e6eee8;
}

:global([data-theme="dark"] .auth-card) {
  border-color: #303c35;
  background: #1b2620;
}

:global([data-theme="dark"] .auth-back),
:global([data-theme="dark"] .social-button) {
  border-color: #35433a;
  background: #202c24;
  color: #e6eee8;
}

:global([data-theme="dark"] .social-button:hover:not(:disabled)) {
  border-color: #527a60;
  background: #26372c;
}

:global([data-theme="dark"] .auth-brand),
:global([data-theme="dark"] .auth-card h1),
:global([data-theme="dark"] .auth-form label > span) {
  color: #edf2eb;
}

:global([data-theme="dark"] .auth-icon) {
  background: #263d2e;
  color: #a6d3a9;
}

:global([data-theme="dark"] .auth-description),
:global([data-theme="dark"] .auth-switch),
:global([data-theme="dark"] .auth-footer),
:global([data-theme="dark"] .auth-divider) {
  color: #adbbb0;
}

:global([data-theme="dark"] .auth-form input) {
  border-color: #3a4b40;
  background: #151f19;
  color: #e6eee8;
}

:global([data-theme="dark"] .auth-form input::placeholder) {
  color: #87988c;
}

:global([data-theme="dark"] .auth-divider::before),
:global([data-theme="dark"] .auth-divider::after) {
  background: #35433a;
}

:global([data-theme="dark"] .auth-error) {
  border-color: #654139;
  background: #392722;
  color: #ffc0ad;
}

:global([data-theme="dark"] .apple-mark) {
  color: #e6eee8;
}

@media (max-width: 380px) {
  .auth-page {
    padding-right: 16px;
    padding-left: 16px;
  }

  .auth-card {
    padding: 23px 19px 19px;
  }
}
</style>
