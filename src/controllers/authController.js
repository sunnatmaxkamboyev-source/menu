import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { asyncHandler } from '../utils/asyncHandler.js'

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })

const publicUser = (user) => ({
  id: user._id,
  username: user.username,
  role: user.role,
})

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const username = String(req.body.username || '').trim().toLowerCase()
  const password = String(req.body.password || '')

  if (!username || !password) {
    return res.status(400).json({ message: 'Login va parolni kiriting' })
  }

  const user = await User.findOne({ username })
  const ok = user && (await user.comparePassword(password))

  if (!ok) {
    return res.status(401).json({ message: "Login yoki parol noto'g'ri" })
  }

  res.json({ token: signToken(user), user: publicUser(user) })
})

// GET /api/auth/me  (token kerak)
export const me = (req, res) => {
  res.json({ user: publicUser(req.user) })
}