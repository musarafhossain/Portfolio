import express from 'express'
import cors from 'cors'
import { config } from './config.js'
import authRoutes from './routes/auth.routes.js'
import contactRoutes from './routes/contact.routes.js'
import contentRoutes from './routes/content.routes.js'
import messagesRoutes from './routes/messages.routes.js'
import uploadsRoutes from './routes/uploads.routes.js'

const app = express()

// Behind nginx: trust the first proxy so rate limiting sees the real client IP.
app.set('trust proxy', 1)
app.disable('x-powered-by')

const origins = (process.env.CORS_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean)
app.use(cors({ origin: origins }))

// Uploaded files. In production nginx serves /uploads/ straight from disk; this covers local dev.
app.use(
  '/uploads',
  express.static(config.uploadDir, {
    maxAge: '7d',
    setHeaders: (res) => res.set('X-Content-Type-Options', 'nosniff'),
  }),
)

// Before the global JSON parser: content has its own, larger body limit.
app.use('/api/v1/content', contentRoutes)
app.use('/api/v1/uploads', uploadsRoutes)

app.use(express.json({ limit: '20kb' }))

app.get('/api/v1/health', (_req, res) => {
  res.json({ status: true, message: 'OK', time: new Date().toISOString() })
})

app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/contact', contactRoutes)
app.use('/api/v1/messages', messagesRoutes)

app.use((_req, res) => {
  res.status(404).json({ status: false, message: 'Not found' })
})

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ status: false, message: 'Request is too large.' })
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ status: false, message: 'Invalid JSON.' })
  }
  console.error(err)
  res.status(500).json({ status: false, message: 'Something went wrong. Please try again later.' })
})

export default app
