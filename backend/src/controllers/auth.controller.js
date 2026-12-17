import { adminConfigured, signToken, verifyPassword } from '../services/auth.service.js'

// POST /api/v1/auth/login  { email, password }
export async function login(req, res, next) {
  try {
    if (!adminConfigured()) {
      return res.status(503).json({ status: false, message: 'Admin login is not set up on the server.' })
    }
    const { email = '', password = '' } = req.body ?? {}
    const emailOk =
      typeof email === 'string' && email.trim().toLowerCase() === process.env.ADMIN_EMAIL.trim().toLowerCase()
    // Always check the password, so a wrong email takes as long as a wrong password.
    const passwordOk =
      typeof password === 'string' && (await verifyPassword(password, process.env.ADMIN_PASSWORD_HASH))
    if (!emailOk || !passwordOk) {
      return res.status(401).json({ status: false, message: 'Wrong email or password.' })
    }
    res.json({ status: true, token: signToken() })
  } catch (err) {
    next(err)
  }
}

// GET /api/v1/auth/me
export function me(_req, res) {
  res.json({ status: true, email: process.env.ADMIN_EMAIL })
}
