import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB } from './src/config/db.js'
import { UPLOADS_DIR } from './src/config/paths.js'
import authRoutes from './src/routes/authRoutes.js'
import categoryRoutes from './src/routes/categoryRoutes.js'
import itemRoutes from './src/routes/itemRoutes.js'
import orderRoutes from './src/routes/orderRoutes.js'
import uploadRoutes from './src/routes/uploadRoutes.js'
import { notFound, errorHandler } from './src/middleware/errorHandler.js'

const app = express()

app.use(cors())
app.use(express.json())

// Yuklangan rasmlar (fayl nomi tasodifiy, shuning uchun uzoq saqlash mumkin)
app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d', immutable: true }))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'QRMenu server ishlayapti' })
})

app.use('/api/auth', authRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/items', itemRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/upload', uploadRoutes)

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server http://localhost:${PORT} da ishlayapti`)
  })
})