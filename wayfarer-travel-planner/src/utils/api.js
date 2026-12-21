import request from './request';

/**
 * @param {{ city: string, budget: number, days: number }} data
 */
export function getTravelRecommend(data) {
  return request.post('/travel/recommend', data);
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

function getApiUrl(path) {
  const base = apiBaseUrl.replace(/\/+$/, '')
  const endpoint = `${base}/${path.replace(/^\/+/, '')}`
  return new URL(endpoint, window.location.origin)
}

function readStreamEvent(block, onChunk) {
  const data = block
    .split(/\r?\n/)
    .filter((line) => line.startsWith('data:'))
    .map((line) => line.slice(5).trimStart())
    .join('\n')

  if (!data) return false
  if (data === '[DONE]') return true

  let event
  try {
    event = JSON.parse(data)
  } catch {
    onChunk(data)
    return false
  }

  if (event.error) {
    throw new Error(typeof event.error === 'string' ? event.error : 'The AI service returned an error.')
  }
  if (event.type === 'chunk' && typeof event.content === 'string') {
    onChunk(event.content)
  } else if (typeof event.content === 'string') {
    onChunk(event.content)
  } else if (typeof event.response === 'string') {
    onChunk(event.response)
  }
  return event.done === true
}

export async function fetchStream(path, data, onChunk) {
  const response = await fetch(getApiUrl(`/travel/${path}`), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream, application/json'
    },
    body: JSON.stringify(data)
  })

  if (!response.ok) {
    const detail = await response.text()
    let message = detail
    try {
      const errorBody = JSON.parse(detail)
      message = errorBody.message || errorBody.error || message
    } catch {
      // Keep plain-text server error messages.
    }
    throw new Error(message || `AI request failed (${response.status}).`)
  }
  if (!response.body) {
    throw new Error('The AI service returned an empty response stream.')
  }

  if (!response.headers.get('content-type')?.includes('text/event-stream')) {
    const body = await response.text()
    let result
    try {
      result = JSON.parse(body)
    } catch {
      if (body) {
        onChunk(body)
        return
      }
      throw new Error('The AI service returned an empty response.')
    }

    if (result.error || result.success === false) {
      throw new Error(result.message || result.error || 'The AI service returned an error.')
    }
    const content = result.content ?? result.response ?? result.answer ?? result.message
    if (typeof content !== 'string' || !content) {
      throw new Error('The AI service response did not contain a reply.')
    }
    onChunk(content)
    return
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  const processEvents = (final = false) => {
    const blocks = buffer.split(/\r?\n\r?\n/)
    buffer = blocks.pop() || ''
    for (const block of blocks) {
      if (readStreamEvent(block, onChunk)) {
        buffer = ''
        return true
      }
    }
    if (final && buffer.trim()) {
      const done = readStreamEvent(buffer, onChunk)
      buffer = ''
      return done
    }
    return false
  }

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      if (processEvents()) {
        await reader.cancel()
        return
      }
    }
    buffer += decoder.decode()
    processEvents(true)
  } catch (error) {
    await reader.cancel()
    throw error
  }
}