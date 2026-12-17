import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { sendContact } from '../controllers/contact.controller.js'

const router = Router()

// 5 messages per IP per hour is plenty for a real visitor.
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { status: false, message: 'Too many messages. Please try again in an hour.' },
})

router.post('/', limiter, sendContact)

export default router
