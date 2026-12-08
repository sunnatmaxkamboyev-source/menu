import { Router } from 'express'
import {
  getCategories,
  createCategory,
  deleteCategory,
} from '../controllers/categoryController.js'
import { protect, requireRole } from '../middleware/auth.js'

const router = Router()

router.get('/', getCategories)
router.post('/', protect, requireRole('admin'), createCategory)
router.delete('/:id', protect, requireRole('admin'), deleteCategory)

export default router