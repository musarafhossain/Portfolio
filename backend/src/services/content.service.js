import fs from 'node:fs/promises'
import path from 'node:path'
import { config } from '../config.js'
import { readJson, writeJson, createQueue } from '../lib/json-store.js'

const contentFile = path.join(config.dataDir, 'content.json')
const enqueue = createQueue()
let cache = null

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

// Fills keys that the stored content does not have yet from the seed, so new
// sections added to the site later show up without touching saved data.
function withDefaults(seed, data) {
  if (!isPlainObject(seed) || !isPlainObject(data)) return data ?? seed
  const out = { ...data }
  for (const [key, value] of Object.entries(seed)) {
    out[key] = key in data ? withDefaults(value, data[key]) : value
  }
  return out
}

async function loadSeed() {
  return JSON.parse(await fs.readFile(config.seedFile, 'utf8'))
}

export async function getContent() {
  if (cache) return cache
  const seed = await loadSeed()
  const stored = await readJson(contentFile, null)
  if (!stored) {
    await writeJson(contentFile, seed)
    cache = seed
  } else {
    cache = withDefaults(seed, stored)
  }
  return cache
}

// Checks the shape the site relies on. Field-level values are free text.
export function validateContent(body) {
  if (!isPlainObject(body)) return 'Content must be an object.'
  const objects = ['profile', 'contact', 'seo', 'theme', 'sections']
  const arrays = ['socials', 'skills', 'education', 'experience', 'projects']
  for (const key of objects) if (!isPlainObject(body[key])) return `"${key}" must be an object.`
  for (const key of arrays) if (!Array.isArray(body[key])) return `"${key}" must be a list.`
  if (typeof body.profile.name !== 'string' || !body.profile.name.trim()) return 'Name is required.'
  return null
}

export function saveContent(body) {
  return enqueue(async () => {
    const data = { ...body, updatedAt: new Date().toISOString() }
    await writeJson(contentFile, data)
    cache = data
    return data
  })
}
