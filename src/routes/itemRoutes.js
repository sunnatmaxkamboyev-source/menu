import { Router } from 'express'
import {
  getItems,
  createItem,
  updateItem,
  deleteItem,
} from '../controllers/itemController.js'
import { protect, requireRole } from '../middleware/auth.js'

const router = Router()

router.get('/', getItems)
router.post('/', protect, requireRole('admin'), createItem)
router.put('/:id', protect, requireRole('admin'), updateItem)
router.delete('/:id', protect, requireRole('admin'), deleteItem)

export default router