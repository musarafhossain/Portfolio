import express, { Router } from 'express'
import { readContent, writeContent } from '../controllers/content.controller.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

router.get('/', readContent)
// The whole site's content is saved in one request, so this route allows a larger body.
router.put('/', requireAdmin, express.json({ limit: '1mb' }), writeContent)

export default router
