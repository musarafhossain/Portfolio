import fs from 'node:fs'
import crypto from 'node:crypto'
import { Router } from 'express'
import multer from 'multer'
import { config } from '../config.js'
import { requireAdmin } from '../middleware/auth.js'

// SVG is left out on purpose: it can carry scripts.
const ALLOWED = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/avif': '.avif',
  'application/pdf': '.pdf',
}

fs.mkdirSync(config.uploadDir, { recursive: true })
// nginx (www-data) serves these files straight from disk, so it must be able to read the folder.
fs.chmodSync(config.uploadDir, 0o755)

const upload = multer({
  storage: multer.diskStorage({
    destination: config.uploadDir,
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ALLOWED[file.mimetype]}`),
  }),
  limits: { fileSize: config.maxUploadBytes, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED[file.mimetype]) return cb(null, true)
    const err = new Error('Only JPG, PNG, WebP, GIF, AVIF or PDF files are allowed.')
    err.status = 415
    cb(err)
  },
})

const router = Router()

// POST /api/v1/uploads  multipart field "file" → { url: "/uploads/<name>" }
router.post('/', requireAdmin, (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      const tooBig = err.code === 'LIMIT_FILE_SIZE'
      return res.status(tooBig ? 413 : err.status || 400).json({
        status: false,
        message: tooBig ? 'File is larger than 5 MB.' : err.message,
      })
    }
    if (!req.file) return res.status(400).json({ status: false, message: 'Choose a file to upload.' })
    res.json({ status: true, url: `/uploads/${req.file.filename}`, name: req.file.originalname })
  })
})

export default router
