import mongoose from 'mongoose'

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log(`MongoDB ga ulandi (baza: ${mongoose.connection.name})`)
  } catch (err) {
    console.error("MongoDB ga ulanib bo'lmadi:", err.message)
    process.exit(1)
  }
}