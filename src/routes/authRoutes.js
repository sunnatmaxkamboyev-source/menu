import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { login, me } from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'

const router = Router()

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: "Juda ko'p urinish. 15 daqiqadan keyin qayta urinib ko'ring" },
})

router.post('/login', loginLimiter, login)
router.get('/me', protect, me)

export default router