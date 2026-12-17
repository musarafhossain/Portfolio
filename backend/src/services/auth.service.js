import crypto from 'node:crypto'
import { promisify } from 'node:util'
import jwt from 'jsonwebtoken'

const scrypt = promisify(crypto.scrypt)
const KEY_LENGTH = 64
const TOKEN_TTL = '7d'

// Format: scrypt$<N>$<salt base64>$<hash base64>. Made by scripts/hash-password.js.
export async function hashPassword(password, N = 16384) {
  const salt = crypto.randomBytes(16)
  const hash = await scrypt(password, salt, KEY_LENGTH, { N })
  return `scrypt$${N}$${salt.toString('base64')}$${hash.toString('base64')}`
}

export async function verifyPassword(password, stored) {
  const [algo, n, salt, hash] = String(stored || '').split('$')
  if (algo !== 'scrypt' || !n || !salt || !hash) return false
  const expected = Buffer.from(hash, 'base64')
  const actual = await scrypt(password, Buffer.from(salt, 'base64'), expected.length, { N: Number(n) })
  return crypto.timingSafeEqual(actual, expected)
}

export const adminConfigured = () =>
  Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH && process.env.JWT_SECRET)

// Changes whenever the password hash changes, so old tokens stop working after a password change.
const passwordVersion = () =>
  crypto.createHash('sha256').update(process.env.ADMIN_PASSWORD_HASH || '').digest('hex').slice(0, 12)

export function signToken() {
  return jwt.sign({ sub: 'admin', pv: passwordVersion() }, process.env.JWT_SECRET, { expiresIn: TOKEN_TTL })
}

export function verifyToken(token) {
  const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] })
  if (payload.sub !== 'admin' || payload.pv !== passwordVersion()) throw new Error('Stale token')
  return payload
}
