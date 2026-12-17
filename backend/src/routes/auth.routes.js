import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { login, me } from '../controllers/auth.controller.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

// Slows down password guessing: 10 tries per IP per 15 minutes.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { status: false, message: 'Too many login attempts. Try again in 15 minutes.' },
})

router.post('/login', loginLimiter, login)
router.get('/me', requireAdmin, me)

export default router
