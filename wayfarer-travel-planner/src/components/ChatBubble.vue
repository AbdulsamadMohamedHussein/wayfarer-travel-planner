<template>
  <div class="chat-bubble" :class="messageClass">
    <div class="bubble-content">
      <div class="message-text" v-if="message.role === 'user'">{{ message.content }}</div>
      <div v-else class="message-text ai-message" v-html="renderedContent"></div>
    </div>
    <div class="message-time" v-if="showTime">{{ formatTime }}</div>
    <button
      v-if="message.role !== 'user' && message.content && allowContinue"
      type="button"
      class="continue-button"
      @click="$emit('continue')"
    >
      <van-icon name="replay" />
      {{ t('continueAnswer') }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { language, t } from '../i18n'

const props = defineProps({
  message: {
    type: Object,
    required: true
  },
  allowContinue: {
    type: Boolean,
    default: false
  }
})

defineEmits(['continue'])

const messageClass = computed(() => {
  return props.message.role === 'user' ? 'user-message' : 'ai-message'
})

const renderedContent = computed(() => {
  const markdown = marked.parse(props.message.content || '', { breaks: true })
  return DOMPurify.sanitize(markdown)
})

const showTime = computed(() => {
  return props.message.timestamp && props.message.content
})

const formatTime = computed(() => {
  if (!props.message.timestamp) return ''
  const date = new Date(props.message.timestamp)
  return new Intl.DateTimeFormat(language.value, { hour: '2-digit', minute: '2-digit' }).format(date)
})
</script>

<style scoped>
.chat-bubble {
  display: flex;
  flex-direction: column;
  max-width: 80%;
}

.user-message {
  align-self: flex-end;
  align-items: flex-end;
}

.ai-message {
  align-self: flex-start;
  align-items: flex-start;
}

:global([dir="rtl"] .chat-bubble.user-message) {
  align-self: flex-start;
  align-items: flex-start;
}

:global([dir="rtl"] .chat-bubble.ai-message) {
  align-self: flex-end;
  align-items: flex-end;
}

.bubble-content {
  padding: 12px 16px;
  border-radius: 16px;
  font-size: 15px;
  line-height: 1.5;
  word-break: break-word;
}

.user-message .bubble-content {
  background: #1989fa;
  color: #fff;
  border-bottom-right-radius: 4px;
}

.ai-message .bubble-content {
  background: #f5f5f5;
  color: #323233;
  border-bottom-left-radius: 4px;
}

.ai-message.message-text {
  white-space: normal;
}

.message-text :deep(p) {
  margin: 0 0 10px;
}

.message-text :deep(p:last-child) {
  margin-bottom: 0;
}

.message-text :deep(ul),
.message-text :deep(ol) {
  margin: 8px 0;
  padding-left: 22px;
}

.message-text :deep(li + li) {
  margin-top: 5px;
}

.message-text :deep(h1),
.message-text :deep(h2),
.message-text :deep(h3) {
  margin: 12px 0 6px;
  font-size: 1.05em;
}

.message-text :deep(a) {
  color: #28745a;
  text-decoration: underline;
}

.message-text :deep(pre) {
  overflow-x: auto;
  padding: 10px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.06);
  white-space: pre-wrap;
}

.message-time {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
  padding: 0 4px;
}

.continue-button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 7px;
  padding: 6px 9px;
  border: 1px solid #dfe7df;
  border-radius: 999px;
  background: transparent;
  color: #4b7256;
  font-size: 11px;
}

.typing {
  display: flex;
  align-items: center;
  gap: 8px;
}

:global([data-theme="dark"] .ai-message .bubble-content) {
  background: #263943;
  color: #e0ecee;
}

:global([data-theme="dark"] .message-time) {
  color: #9aadb4;
}

:global([data-theme="dark"] .continue-button) {
  border-color: #405660;
  color: #a5ddd4;
}
</style>