import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'

// Reads a JSON file. Returns `fallback` when the file does not exist yet.
export async function readJson(file, fallback) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'))
  } catch (err) {
    if (err.code === 'ENOENT') return fallback
    throw err
  }
}

// Writes to a temp file first, then renames it, so a crash never leaves half a file.
export async function writeJson(file, data) {
  await fs.mkdir(path.dirname(file), { recursive: true })
  const tmp = `${file}.${crypto.randomBytes(4).toString('hex')}.tmp`
  await fs.writeFile(tmp, JSON.stringify(data, null, 2))
  await fs.rename(tmp, file)
}

// Runs writers one at a time so two saves never overwrite each other halfway.
export function createQueue() {
  let last = Promise.resolve()
  return (task) => {
    const run = last.then(task, task)
    last = run.catch(() => {})
    return run
  }
}
