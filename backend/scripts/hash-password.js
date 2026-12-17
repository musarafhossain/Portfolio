// Prints a hash for ADMIN_PASSWORD_HASH in backend/.env.
//   npm run hash-password -- "your-strong-password"
// Also prints a random JWT_SECRET if you need one.
import crypto from 'node:crypto'
import { hashPassword } from '../src/services/auth.service.js'

const password = process.argv[2]
if (!password || password.length < 10) {
  console.error('Usage: npm run hash-password -- "<password of 10+ characters>"')
  process.exit(1)
}

console.log(`ADMIN_PASSWORD_HASH=${await hashPassword(password)}`)
console.log(`JWT_SECRET=${crypto.randomBytes(48).toString('base64url')}`)
