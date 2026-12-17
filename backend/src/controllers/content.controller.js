import { getContent, saveContent, validateContent } from '../services/content.service.js'

// GET /api/v1/content (public)
export async function readContent(_req, res, next) {
  try {
    res.set('Cache-Control', 'no-cache')
    res.json({ status: true, data: await getContent() })
  } catch (err) {
    next(err)
  }
}

// PUT /api/v1/content (admin) — replaces the whole document
export async function writeContent(req, res, next) {
  try {
    const error = validateContent(req.body)
    if (error) return res.status(422).json({ status: false, message: error })
    res.json({ status: true, message: 'Saved.', data: await saveContent(req.body) })
  } catch (err) {
    next(err)
  }
}
