import { adminConfigured, verifyToken } from '../services/auth.service.js'

export function requireAdmin(req, res, next) {
  if (!adminConfigured()) {
    return res.status(503).json({ status: false, message: 'Admin login is not set up on the server.' })
  }
  const header = req.get('authorization') || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  try {
    req.admin = verifyToken(token)
    next()
  } catch {
    res.status(401).json({ status: false, message: 'Please log in again.' })
  }
}
