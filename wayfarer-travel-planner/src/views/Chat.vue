<template>
  <div class="page-container chat-page">
    <div class="page-header">
      <van-nav-bar left-arrow :left-text="t('back')" fixed @click-left="router.push('/')">
        <template #title>
          <span class="nav-brand">
            <img src="../assets/logo.svg" alt="" width="22" height="22" />
            {{ t('chatTitle') }}
          </span>
        </template>
        <template #right>
          <nav class="desk-nav" aria-label="Main">
            <router-link to="/" class="desk-nav-link">Plan</router-link>
            <router-link to="/profile" class="desk-nav-link">Account</router-link>
          </nav>
        </template>
      </van-nav-bar>
    </div>

    <div class="chat-container" ref="chatContainer">
      <section v-if="generatedPrompt" class="prompt-export" aria-labelledby="prompt-export-title">
        <div class="prompt-export-heading">
          <strong id="prompt-export-title">{{ t('promptUsed') }}</strong>
          <button
            type="button"
            class="prompt-view-toggle"
            :aria-expanded="promptExpanded"
            @click="promptExpanded = !promptExpanded"
          >
            {{ promptExpanded ? t('hidePrompt') : t('viewPrompt') }}
          </button>
          <button type="button" class="copy-prompt-button" @click="copyPrompt">
            {{ t('copyPrompt') }}
          </button>
        </div>
        <pre v-if="promptExpanded" class="prompt-text">{{ generatedPrompt }}</pre>
      </section>

      <div v-if="messages.length === 0" class="chat-empty">
        <van-empty :description="t('startConversation')" />
        <div class="quick-questions">
          <div class="quick-title">{{ t('quickQuestions') }}</div>
          <button class="quick-tag" v-for="question in quickQuestions" :key="question" type="button" @click="sendMessage(question)">
            {{ question }}
          </button>
        </div>
      </div>
      <div v-else class="message-list">
        <ChatBubble
          v-for="message in messages"
          :key="message.id"
          :message="message"
          :allow-continue="!isStreaming"
          @continue="continueAnswer"
        />
        <div v-if="isStreaming" class="streaming-indicator">
          <van-loading type="spinner" size="24"/>
          <span>{{ t('thinking') }}</span>
        </div>
      </div>
    </div>

    <div class="chat-input-area">
      <van-cell-group inset>
        <van-field v-model="inputMessage" :placeholder="t('askPlaceholder')" :disabled="isStreaming">
          <template #button>
            <van-button size="small" type="primary" @click="sendMessage()"
              :loading="isStreaming" :disabled="!inputMessage.trim() || isStreaming">{{ t('send') }}</van-button>
          </template>
        </van-field>
      </van-cell-group>
    </div>
  </div>
</template>


<script setup>
import { nextTick, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai'
import { firebaseApp } from '../firebase'
import ChatBubble from '../components/ChatBubble.vue'
import { language, t } from '../i18n'

const router = useRouter()
const route = useRoute()
const inputMessage = ref('')
const isStreaming = ref(false)
const messages = ref([])
const chatContainer = ref(null)
const generatedPrompt = ref('')
const promptExpanded = ref(false)

const scrollToBottom = () => {
  if(chatContainer.value){
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}
const quickQuestions = [
  'What should I not miss in Nairobi on a first visit?',
  'How do I get from JKIA to Westlands cheaply?',
  'Where do I eat well in Nairobi for under KES 1,000?',
  'Which Nairobi day trip is worth the money?'
]

const languageNames = {
  en: 'English', es: 'Spanish', fr: 'French', zh: 'Chinese', ja: 'Japanese',
  ar: 'Arabic', ru: 'Russian', pt: 'Portuguese'
}

const buildSystemPrompt = () => [
  'You are Wayfarer, a Nairobi travel guide for visitors to Kenya.',
  `Reply in ${languageNames[language.value] || 'English'}.`,
  'Answer every part of the traveler’s request with complete, practical detail. Use clear headings and numbered lists when useful. Give costs in Kenyan shillings (KES), name the neighbourhood, explain how to get there (matatu, Bolt, boda boda or hired car) and mention whether M-Pesa is accepted.',
  'Never invent addresses, transit lines, schedules, opening hours, prices, visa rules, or availability. Give specific details only when you are confident; otherwise label costs as estimates and clearly say what the traveler must verify with an official source. If the answer is long, organize it into readable sections and finish the response rather than stopping mid-list.'
].join('\n')

let chatSessionPromise = null
const getChatSession = () => {
  if (!chatSessionPromise) {
    chatSessionPromise = (async () => {
      const ai = getAI(firebaseApp, { backend: new GoogleAIBackend() })
      const model = getGenerativeModel(ai, {
        model: 'gemini-2.5-flash',
        systemInstruction: buildSystemPrompt(),
      })
      return model.startChat()
    })()
  }
  return chatSessionPromise
}

const describeAiError = (error) => {
  const raw = error?.message || ''
  if (/permission|403|precondition|not found|exhausted|quota|failed/i.test(raw)) {
    return 'The Gemini API is not enabled for this Firebase project yet. In Firebase Console, open AI Logic, click Get started, then try again.'
  }
  return raw
}

const copyPrompt = async () => {
  try {
    await navigator.clipboard.writeText(generatedPrompt.value)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = generatedPrompt.value
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    textarea.remove()
    if (!copied) {
      showToast(t('copyPromptFailed'))
      return
    }
  }
  showToast(t('promptCopied'))
}

const fetchAIResponse = async (userMessage) => {
  isStreaming.value = true
  messages.value.push({
    id:Date.now()+2,
    role:'AI',
    content:'',
    timestamp:new Date().toISOString()
  })
  const assistantMessage = messages.value[messages.value.length - 1]
  await nextTick()

  try {
    const session = await getChatSession()
    const result = await session.sendMessageStream(userMessage)
    for await (const chunk of result.stream) {
      const text = chunk.text()
      if (text) {
        assistantMessage.content += text
        scrollToBottom()
      }
    }
    if (!assistantMessage.content) {
      assistantMessage.content = t('emptyAnswer')
    }
  } catch (error) {
    console.error('AI chat request failed:', error)
    assistantMessage.content = `${t('aiError')} ${describeAiError(error)}`
  } finally {
    isStreaming.value = false
    scrollToBottom()
  }
}

const addUserMessage = (msg, contextContent = msg) => {
  messages.value.push({
    id:Date.now(),
    role:'user',
    content:msg,
    contextContent,
    timestamp:new Date().toISOString()
  })
}

const sendMessage = (question, requestPrompt = question) => {
  const msg = (question ?? inputMessage.value).trim()
  if (!msg || isStreaming.value) return
  const prompt = requestPrompt ?? msg
  addUserMessage(msg, prompt)
  inputMessage.value = ''
  fetchAIResponse(prompt)
}

const continueAnswer = () => {
  sendMessage(t('continueAnswer'), 'Continue your previous answer. Do not repeat completed information. Finish any incomplete list or section and add any remaining useful details needed to answer the traveler’s original request.')
}

onMounted(() => {
  if (route.query.plan === 'itinerary') {
    try {
      const savedPlan = JSON.parse(sessionStorage.getItem('wayfarer-itinerary') || 'null')
      sessionStorage.removeItem('wayfarer-itinerary')
      if (savedPlan?.prompt) {
        generatedPrompt.value = savedPlan.prompt
        sendMessage(savedPlan.display || t('itineraryPrompt'), savedPlan.prompt)
        return
      }
    } catch (error) {
      console.error('Saved itinerary could not be loaded:', error)
    }
  }

  if (typeof route.query.prompt === 'string') {
    generatedPrompt.value = route.query.prompt
    sendMessage(
      typeof route.query.display === 'string' ? route.query.display : t('itineraryPrompt'),
      route.query.prompt
    )
  }
})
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

.page-header {
  height: 46px;
}

.chat-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  padding-bottom: 0px !important;
}

.chat-container {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px;
  padding-bottom: 60px;
  overscroll-behavior: contain;
}

.prompt-export {
  margin: 0 0 16px;
  padding: 12px;
  border: 1px solid #e4e9e4;
  border-radius: 10px;
  background: #fff;
}

.prompt-export-heading {
  display: flex;
  align-items: center;
  gap: 9px;
}

.prompt-export-heading strong {
  min-width: 0;
  flex: 1;
  color: #31483a;
  font-size: 12px;
}

.prompt-view-toggle,
.copy-prompt-button {
  flex: 0 0 auto;
  padding: 7px 9px;
  border: 1px solid #dfe7df;
  border-radius: 7px;
  background: #fff;
  color: #397052;
  font-size: 10px;
  font-weight: 650;
}

.copy-prompt-button {
  border-color: #28745a;
  background: #28745a;
  color: #fff;
}

.prompt-text {
  max-height: 220px;
  overflow: auto;
  margin: 11px 0 0;
  padding: 10px;
  border-radius: 7px;
  background: #f4f6f2;
  color: #34443a;
  font-family: inherit;
  font-size: 10px;
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  direction: ltr;
  text-align: left;
}

.chat-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.quick-questions {
  margin-top: 32px;
  text-align: center;
}

.quick-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 16px;
}

.quick-tag {
  margin: 8px;
  padding: 8px 12px;
  border: 0;
  border-radius: 999px;
  background: #f1f3f5;
  color: #323233;
  cursor: pointer;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.streaming-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  color: #999;
  font-size: 14px;
}

.chat-input-area {
  position: fixed;
  bottom: calc(58px + env(safe-area-inset-bottom));
  left: 0;
  right: 0;
  background: #fff;
  padding: 8px 16px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  max-width: 750px;
  margin: 0 auto;
  padding-bottom: 8px;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.chat-input-area :deep(.van-field) {
  background: #f7f8fa;
  border-radius: 20px;
  padding: 8px 16px;
}

:global([data-theme="dark"] .chat-page) {
  background: #111a22;
  color: #e9f1f3;
}

:global([data-theme="dark"] .prompt-export) {
  border-color: #354550;
  background: #1b2731;
}

:global([data-theme="dark"] .prompt-export-heading strong) {
  color: #e9f1f3;
}

:global([data-theme="dark"] .prompt-view-toggle) {
  border-color: #405660;
  background: #263943;
  color: #c2e8e2;
}

:global([data-theme="dark"] .prompt-text) {
  background: #111a22;
  color: #d4e0e3;
}

:global([data-theme="dark"] .quick-title),
:global([data-theme="dark"] .streaming-indicator) {
  color: #9aadb4;
}

:global([data-theme="dark"] .quick-tag) {
  background: #263943;
  color: #e0ecee;
}

:global([data-theme="dark"] .chat-input-area) {
  border-top: 1px solid #354550;
  background: rgba(22, 35, 44, 0.94);
}

:global([data-theme="dark"] .chat-input-area .van-field) {
  background: #263943;
}
</style>
