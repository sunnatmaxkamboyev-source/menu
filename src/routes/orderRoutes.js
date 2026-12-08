import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
} from '../controllers/orderController.js'
import { protect, requireRole } from '../middleware/auth.js'

const router = Router()

// Kafe wifi sida hamma bir IP dan keladi, shuning uchun limit bo'sh emas
const orderLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 30,
  message: { message: "Juda ko'p buyurtma yuborildi. Bir ozdan keyin urinib ko'ring" },
})

router.post('/', orderLimiter, createOrder)
router.get('/', protect, requireRole('kitchen'), getOrders)
router.get('/:id', getOrder)
router.patch('/:id/status', protect, requireRole('kitchen'), updateOrderStatus)

export default router