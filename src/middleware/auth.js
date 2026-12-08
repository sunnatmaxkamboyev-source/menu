import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// Token borligini va to'g'riligini tekshiradi
export const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null

  if (!token) {
    return res.status(401).json({ message: 'Tizimga kiring' })
  }

  let payload
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET)
  } catch {
    return res.status(401).json({ message: 'Token yaroqsiz yoki muddati tugagan' })
  }

  const user = await User.findById(payload.id).select('-password')
  if (!user) {
    return res.status(401).json({ message: 'Foydalanuvchi topilmadi' })
  }

  req.user = user
  next()
})

// Faqat berilgan rollarga ruxsat beradi
export const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Bu amal uchun ruxsat yo'q" })
    }
    next()
  }