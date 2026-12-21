<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth'
import { auth } from '../firebase'
import { t } from '../i18n'

const router = useRouter()
const route = useRoute()
const mode = ref(route.query.mode === 'signin' ? 'signin' : 'signup')
const username = ref('')
const recoveryEmail = ref('')
const password = ref('')
const confirmPassword = ref('')
const resetMode = ref(false)
const resetEmail = ref('')
const submitting = ref(false)
const errorMessage = ref('')

// Accounts without a recovery email are signed in through a private address
// derived from the username. It is never shown or mailed; it keeps names unique.
const ACCOUNT_DOMAIN = 'users.nairobi-budget.app'
const usernamePattern = /^[A-Za-z][A-Za-z0-9_]{2,19}$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isEmailAddress = (value) => value.includes('@')
const syntheticEmail = (name) => `${name.toLowerCase()}@${ACCOUNT_DOMAIN}`

// A new account opens on the account screen; blocked pages take priority.
const afterAuthPath = () => {
  const next = route.query.next
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') ? next : '/profile'
}

// Anyone who already has an account belongs in the planner, not on this screen.
onMounted(async () => {
  await auth.authStateReady()
  if (auth.currentUser) await router.replace(afterAuthPath())
})

const firebaseErrorKeys = {
  'auth/email-already-in-use': 'authUsernameTaken',
  'auth/invalid-email': 'authUsernameInvalid',
  'auth/weak-password': 'authPasswordTooWeak',
  'auth/invalid-credential': 'authInvalidCredentials',
  'auth/user-not-found': 'authInvalidCredentials',
  'auth/wrong-password': 'authInvalidCredentials',
  'auth/user-disabled': 'authInvalidCredentials',
  'auth/operation-not-allowed': 'authProviderDisabled',
  'auth/unauthorized-domain': 'authUnauthorizedDomain',
  'auth/network-request-failed': 'authNetworkError',
  'auth/internal-error': 'authNetworkError',
  'auth/too-many-requests': 'authTooManyRequests'
}

const passwordRules = computed(() => [
  { id: 'length', label: t('passwordRuleLength'), met: password.value.length >= 12 },
  { id: 'capital', label: t('passwordRuleCapital'), met: /[A-Z]/.test(password.value) },
  { id: 'number', label: t('passwordRuleNumber'), met: /[0-9]/.test(password.value) },
  { id: 'special', label: t('passwordRuleSpecial'), met: /[^A-Za-z0-9]/.test(password.value) }
])

const passwordIsStrong = computed(() => passwordRules.value.every((rule) => rule.met))

const submit = async () => {
  errorMessage.value = ''
  const identifier = username.value.trim()
  const addedEmail = recoveryEmail.value.trim()

  if (mode.value === 'signup') {
    if (!usernamePattern.test(identifier)) {
      errorMessage.value = t('authUsernameInvalid')
      return
    }
    if (!passwordIsStrong.value) {
      errorMessage.value = t('authPasswordTooWeak')
      return
    }
    if (password.value !== confirmPassword.value) {
      errorMessage.value = t('authPasswordMismatch')
      return
    }
    if (addedEmail && !emailPattern.test(addedEmail)) {
      errorMessage.value = t('authInvalidEmail')
      return
    }
  } else if (!isEmailAddress(identifier) && !usernamePattern.test(identifier)) {
    errorMessage.value = t('authUsernameInvalid')
    return
  }

  submitting.value = true
  try {
    if (mode.value === 'signup') {
      const accountEmail = addedEmail || syntheticEmail(identifier)
      const credential = await createUserWithEmailAndPassword(auth, accountEmail, password.value)
      await updateProfile(credential.user, { displayName: identifier })
    } else {
      const accountEmail = isEmailAddress(identifier) ? identifier : syntheticEmail(identifier)
      await signInWithEmailAndPassword(auth, accountEmail, password.value)
    }
    await router.replace(afterAuthPath())
  } catch (error) {
    if (!firebaseErrorKeys[error.code]) console.error('Firebase authentication failed:', error)
    errorMessage.value = t(firebaseErrorKeys[error.code] || 'authUnexpectedError')
  } finally {
    submitting.value = false
  }
}

const openReset = () => {
  resetMode.value = true
  errorMessage.value = ''
  resetEmail.value = isEmailAddress(username.value) ? username.value.trim() : ''
}

const closeReset = () => {
  resetMode.value = false
  errorMessage.value = ''
}

const sendReset = async () => {
  errorMessage.value = ''
  const address = resetEmail.value.trim()
  if (!emailPattern.test(address)) {
    errorMessage.value = t('authInvalidEmail')
    return
  }

  submitting.value = true
  try {
    await sendPasswordResetEmail(auth, address)
    showToast(t('authResetSent'))
    resetMode.value = false
    username.value = address
    password.value = ''
  } catch (error) {
    // Unknown addresses are reported as sent so the form cannot reveal accounts.
    if (error.code === 'auth/user-not-found') {
      showToast(t('authResetSent'))
      resetMode.value = false
      return
    }
    if (!firebaseErrorKeys[error.code]) console.error('Firebase password reset failed:', error)
    errorMessage.value = t(firebaseErrorKeys[error.code] || 'authUnexpectedError')
  } finally {
    submitting.value = false
  }
}

const toggleMode = () => {
  mode.value = mode.value === 'signup' ? 'signin' : 'signup'
  resetMode.value = false
  errorMessage.value = ''
  password.value = ''
  confirmPassword.value = ''
}
</script>

<template>
  <main class="auth-page">
    <header class="auth-header">
      <span class="auth-brand">
        <img class="auth-mark" src="../assets/logo.svg" alt="" width="29" height="29" />
        <span>Nairobi Budget</span>
      </span>
    </header>

    <section class="auth-card">
      <div class="auth-icon"><van-icon name="user-o" /></div>
      <p class="auth-eyebrow">{{ t('authEyebrow') }}</p>
      <h1>{{ resetMode ? t('authResetTitle') : mode === 'signup' ? t('authCreateTitle') : t('authSignInTitle') }}</h1>
      <p class="auth-description">{{ resetMode ? t('authResetDescription') : t('authDescription') }}</p>

      <form v-if="resetMode" class="auth-form" @submit.prevent="sendReset">
        <label>
          <span>{{ t('authEmail') }}</span>
          <input
            v-model="resetEmail"
            type="email"
            autocomplete="email"
            :placeholder="t('authEmailPlaceholder')"
            required
          />
        </label>

        <p v-if="errorMessage" class="auth-error" role="alert">{{ errorMessage }}</p>
        <button class="auth-submit" type="submit" :disabled="submitting">
          {{ submitting ? t('authWorking') : t('authResetSend') }}
          <van-icon v-if="!submitting" name="envelop-o" />
        </button>
        <button class="auth-link" type="button" @click="closeReset">{{ t('authResetBack') }}</button>
      </form>

      <form v-else class="auth-form" @submit.prevent="submit">
        <label>
          <span>{{ mode === 'signup' ? t('authUsername') : t('authUsernameOrEmail') }}</span>
          <input
            v-model="username"
            type="text"
            autocomplete="username"
            autocapitalize="none"
            spellcheck="false"
            :placeholder="mode === 'signup' ? t('authUsernamePlaceholder') : t('authUsernameOrEmail')"
            required
          />
        </label>
        <p class="auth-hint">{{ mode === 'signup' ? t('authUsernameHint') : t('authSignInHint') }}</p>
        <template v-if="mode === 'signup'">
          <label>
            <span>{{ t('authEmailOptional') }}</span>
            <input
              v-model="recoveryEmail"
              type="email"
              autocomplete="email"
              :placeholder="t('authEmailPlaceholder')"
            />
          </label>
          <p class="auth-hint">{{ t('authEmailHint') }}</p>
        </template>
        <label>
          <span>{{ t('authPassword') }}</span>
          <input
            v-model="password"
            :autocomplete="mode === 'signup' ? 'new-password' : 'current-password'"
            type="password"
            :minlength="mode === 'signup' ? 12 : null"
            :placeholder="t('authPasswordPlaceholder')"
            required
          />
        </label>
        <ul v-if="mode === 'signup'" class="password-rules">
          <li v-for="rule in passwordRules" :key="rule.id" :class="{ met: rule.met }">
            <van-icon :name="rule.met ? 'checked' : 'circle'" />
            <span>{{ rule.label }}</span>
          </li>
        </ul>
        <label v-if="mode === 'signup'">
          <span>{{ t('authConfirmPassword') }}</span>
          <input
            v-model="confirmPassword"
            type="password"
            autocomplete="new-password"
            minlength="12"
            :placeholder="t('authConfirmPassword')"
            required
          />
        </label>

        <p v-if="errorMessage" class="auth-error" role="alert">{{ errorMessage }}</p>
        <button class="auth-submit" type="submit" :disabled="submitting">
          {{ submitting ? t('authWorking') : mode === 'signup' ? t('authCreateButton') : t('authSignInButton') }}
          <van-icon v-if="!submitting" name="arrow" />
        </button>
        <button v-if="mode === 'signin'" class="auth-link" type="button" @click="openReset">
          {{ t('authForgotPassword') }}
        </button>
      </form>

      <p v-if="!resetMode" class="auth-switch">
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
  background: var(--color-canvas);
  color: var(--color-ink);
}

.auth-header {
  display: flex;
  max-width: 430px;
  height: 66px;
  align-items: center;
  gap: 12px;
  margin: 0 auto;
}

.auth-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--color-ink);
  font-size: 18px;
  font-weight: 750;
  letter-spacing: -0.5px;
  text-decoration: none;
}

.auth-mark {
  width: 29px;
  height: 29px;
  border-radius: 7px;
}

.brand-period {
  color: var(--color-clay);
}

.auth-card {
  max-width: 410px;
  margin: clamp(16px, 6vh, 52px) auto 0;
  padding: 28px 28px 22px;
  border: 1px solid var(--color-line);
  border-radius: 20px;
  background: var(--color-card);
  box-shadow: 0 14px 36px rgba(72, 52, 32, 0.08);
}

.auth-icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 13px;
  background: var(--color-green-soft);
  color: var(--color-green);
  font-size: 19px;
}

.auth-eyebrow {
  margin: 19px 0 4px;
  color: var(--color-muted);
  font-size: 9px;
  font-weight: 750;
  letter-spacing: 1.3px;
}

.auth-card h1 {
  margin: 0;
  color: var(--color-ink);
  font-size: 26px;
  font-weight: 650;
  letter-spacing: -0.9px;
  line-height: 1.2;
}

.auth-description {
  margin: 8px 0 19px;
  color: var(--color-muted);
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
  border: 1px solid var(--color-line);
  border-radius: 10px;
  background: var(--color-card);
  color: var(--color-ink);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.social-button:hover:not(:disabled) {
  border-color: var(--color-green);
  background: var(--color-canvas);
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
  color: var(--color-ink);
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
  color: var(--color-muted);
  font-size: 10px;
}

.auth-divider::before,
.auth-divider::after {
  height: 1px;
  flex: 1;
  background: var(--color-line);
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
  color: var(--color-ink);
  font-size: 11px;
  font-weight: 650;
}

.auth-form input {
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--color-line);
  border-radius: 10px;
  outline: none;
  background: var(--color-canvas);
  color: var(--color-ink);
  font: inherit;
  font-size: 13px;
}

.auth-form input:focus {
  border-color: var(--color-green);
  box-shadow: 0 0 0 3px rgba(35, 86, 61, 0.14);
}

.auth-hint {
  margin: -4px 0 0;
  color: var(--color-muted);
  font-size: 10px;
  line-height: 1.5;
}

.password-rules {
  display: grid;
  gap: 5px;
  margin: -3px 0 1px;
  padding: 9px 11px;
  border: 1px solid var(--color-line);
  border-radius: 9px;
  background: var(--color-canvas);
  list-style: none;
}

.password-rules li {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--color-muted);
  font-size: 10.5px;
  line-height: 1.4;
}

.password-rules li.met {
  color: var(--color-green);
  font-weight: 600;
}

.password-rules .van-icon {
  flex: 0 0 auto;
  font-size: 12px;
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
  background: var(--color-green);
  color: var(--color-on-green);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.auth-submit:hover:not(:disabled) {
  background: var(--color-green-dark);
}

.auth-switch {
  margin: 16px 0 0;
  color: var(--color-muted);
  text-align: center;
  font-size: 11px;
}

.auth-link {
  justify-self: center;
  padding: 6px 8px;
  border: 0;
  background: transparent;
  color: var(--color-green);
  font: inherit;
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
}

.auth-switch button {
  padding: 3px 4px;
  border: 0;
  background: transparent;
  color: var(--color-green);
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
  color: var(--color-muted);
  font-size: 9px;
  text-align: center;
}

/* Surfaces and text follow the shared palette; only the error state needs its own dark values. */
:global([data-theme="dark"] .auth-error) {
  border-color: #6a4234;
  background: #35241c;
  color: #ffc2a6;
}

:global([data-theme="dark"] .auth-form input::placeholder) {
  color: var(--color-muted);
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
