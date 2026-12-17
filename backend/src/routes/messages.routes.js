import { Router } from 'express'
import { list, remove, update } from '../controllers/messages.controller.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

router.use(requireAdmin)
router.get('/', list)
router.patch('/:id', update)
router.delete('/:id', remove)

export default router
