import path from 'node:path'
import { fileURLToPath } from 'node:url'

const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const fromBackend = (p, fallback) => path.resolve(backendDir, p || fallback)

export const config = {
  // Runtime data: content.json and messages.json. Back this folder up.
  dataDir: fromBackend(process.env.DATA_DIR, 'data'),
  // Uploaded photos and files. Back this folder up too.
  uploadDir: fromBackend(process.env.UPLOAD_DIR, 'uploads'),
  // Starting content, used the first time the API runs (and to fill in new keys later).
  seedFile: fromBackend(process.env.SEED_FILE, '../app/src/content/seed.json'),
  maxUploadBytes: 5 * 1024 * 1024,
}
