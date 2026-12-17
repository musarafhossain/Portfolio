import path from 'node:path'
import crypto from 'node:crypto'
import { config } from '../config.js'
import { readJson, writeJson, createQueue } from '../lib/json-store.js'

const file = path.join(config.dataDir, 'messages.json')
const enqueue = createQueue()
const MAX_MESSAGES = 1000

export const listMessages = () => readJson(file, [])

export function addMessage({ name, email, subject, message }) {
  return enqueue(async () => {
    const list = await readJson(file, [])
    const item = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    }
    list.unshift(item)
    await writeJson(file, list.slice(0, MAX_MESSAGES))
    return item
  })
}

export function updateMessage(id, changes) {
  return enqueue(async () => {
    const list = await readJson(file, [])
    const item = list.find((m) => m.id === id)
    if (!item) return null
    if (typeof changes.read === 'boolean') item.read = changes.read
    await writeJson(file, list)
    return item
  })
}

export function deleteMessage(id) {
  return enqueue(async () => {
    const list = await readJson(file, [])
    const next = list.filter((m) => m.id !== id)
    if (next.length === list.length) return false
    await writeJson(file, next)
    return true
  })
}
