import crypto from 'node:crypto'
import path from 'node:path'
import sharp from 'sharp'
import { UPLOADS_DIR } from '../config/paths.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// POST /api/upload  (faqat admin)
export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Rasm tanlanmagan' })
  }

  const filename = `${crypto.randomUUID()}.jpg`

  try {
    await sharp(req.file.buffer)
      .rotate() // telefon rasmining to'g'ri aylanishi
      .resize({ width: 1000, height: 1000, fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' }) // shaffof PNG fon oq bo'ladi
      .jpeg({ quality: 80 })
      .toFile(path.join(UPLOADS_DIR, filename))
  } catch {
    return res.status(400).json({ message: "Rasm fayli buzilgan yoki noto'g'ri" })
  }

  res.status(201).json({ url: `/uploads/${filename}` })
})