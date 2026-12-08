import 'dotenv/config'
import mongoose from 'mongoose'
import Category from './models/Category.js'
import Item from './models/Item.js'

const categoryNames = [
  'Taomlar',
  'Kabob',
  'Salatlar',
  'Desertlar',
  'Ichimliklar',
  'Salqin ichimliklar',
]

async function seed() {
  await mongoose.connect(process.env.MONGO_URI)

  if ((await Category.countDocuments()) > 0 || (await Item.countDocuments()) > 0) {
    console.log("Baza bo'sh emas, seed o'tkazib yuborildi")
    await mongoose.disconnect()
    return
  }

  const cats = await Category.insertMany(categoryNames.map((name) => ({ name })))
  const byName = Object.fromEntries(cats.map((c) => [c.name, c._id]))

  await Item.insertMany([
    { name: 'Osh', category: byName['Taomlar'], price: 45000, desc: "Qo'y go'shti bilan, an'anaviy" },
    { name: "Lag'mon", category: byName['Taomlar'], price: 38000, desc: "Qo'lda cho'zilgan lag'mon" },
    { name: 'Shashlik', category: byName['Kabob'], price: 18000, desc: "Ko'mirda pishirilgan" },
    { name: 'Choy', category: byName['Ichimliklar'], price: 8000, desc: "Ko'k yoki qora choy" },
  ])

  console.log("Boshlang'ich ma'lumotlar qo'shildi")
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})