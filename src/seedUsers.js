import 'dotenv/config'
import mongoose from 'mongoose'
import User from './models/User.js'

const users = [
  {
    username: process.env.ADMIN_USERNAME,
    password: process.env.ADMIN_PASSWORD,
    role: 'admin',
  },
  {
    username: process.env.KITCHEN_USERNAME,
    password: process.env.KITCHEN_PASSWORD,
    role: 'kitchen',
  },
]

async function seedUsers() {
  for (const u of users) {
    if (!u.username || !u.password || u.password.length < 6) {
      console.error(".env da login yoki parol yo'q (parol kamida 6 belgi bo'lsin):", u.role)
      process.exit(1)
    }
  }

  await mongoose.connect(process.env.MONGO_URI)

  for (const u of users) {
    const username = u.username.trim().toLowerCase()
    const existing = await User.findOne({ username })

    if (existing) {
      existing.password = u.password
      existing.role = u.role
      await existing.save()
      console.log(`Yangilandi: ${username} (${u.role})`)
    } else {
      await User.create({ username, password: u.password, role: u.role })
      console.log(`Yaratildi: ${username} (${u.role})`)
    }
  }

  await mongoose.disconnect()
}

seedUsers().catch((err) => {
  console.error(err)
  process.exit(1)
})