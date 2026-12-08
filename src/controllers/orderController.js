import Order from '../models/Order.js'
import Item from '../models/Item.js'
import Counter from '../models/Counter.js'
import { asyncHandler } from '../utils/asyncHandler.js'

const TABLE_COUNT = Number(process.env.TABLE_COUNT) || 12

// Bugungi sana (Toshkent vaqti bilan): 2026-12-07
const todayKey = () =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Tashkent' })

async function nextNumber(day) {
  const counter = await Counter.findOneAndUpdate(
    { _id: `orders-${day}` },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  )
  return counter.seq
}

// Qaysi holatga faqat qaysi holatdan o'tish mumkin
const ALLOWED_FROM = {
  tayyorlanmoqda: ['yangi'],
  bekor: ['yangi'],
  tayyor: ['tayyorlanmoqda'],
  topshirildi: ['tayyor'],
}

// POST /api/orders  (loginsiz, mijoz yuboradi)
export const createOrder = asyncHandler(async (req, res) => {
  const tableNum = Number(String(req.body.table ?? '').trim())
  if (!Number.isInteger(tableNum) || tableNum < 1 || tableNum > TABLE_COUNT) {
    return res.status(400).json({ message: "Stol raqami noto'g'ri" })
  }

  const lines = req.body.items
  if (!Array.isArray(lines) || lines.length === 0) {
    return res.status(400).json({ message: "Buyurtma bo'sh" })
  }
  if (lines.length > 50) {
    return res.status(400).json({ message: "Buyurtmada juda ko'p taom bor" })
  }

  // Bir xil taom ikki marta kelsa sonlarini qo'shamiz
  const qtyById = new Map()
  for (const line of lines) {
    const qty = Number(line?.qty)
    if (typeof line?.itemId !== 'string' || !Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({ message: "Taom yoki uning soni noto'g'ri" })
    }
    qtyById.set(line.itemId, (qtyById.get(line.itemId) || 0) + qty)
  }
  for (const qty of qtyById.values()) {
    if (qty > 50) {
      return res.status(400).json({ message: "Bitta taomdan 50 tadan ko'p buyurtma qilib bo'lmaydi" })
    }
  }

  // Narx va nomni bazadan olamiz (mijozga ishonmaymiz)
  const found = await Item.find({ _id: { $in: [...qtyById.keys()] } })
  if (found.length !== qtyById.size) {
    return res.status(400).json({
      message: "Ba'zi taomlar topilmadi. Menyu yangilangan bo'lishi mumkin, sahifani yangilang",
    })
  }

  const items = found.map((i) => ({
    name: i.name,
    price: i.price,
    qty: qtyById.get(String(i._id)),
  }))
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  const day = todayKey()
  const number = await nextNumber(day)

  const order = await Order.create({ number, day, table: String(tableNum), items, total })
  res.status(201).json(order)
})

// GET /api/orders  (faqat oshxona)
// ?status=yangi  yoki  ?day=2026-12-07  (standart: bugungi buyurtmalar)
export const getOrders = asyncHandler(async (req, res) => {
  const filter = { day: req.query.day || todayKey() }
  if (req.query.status) filter.status = req.query.status

  const orders = await Order.find(filter).sort({ createdAt: 1 }).limit(200)
  res.json(orders)
})

// GET /api/orders/:id  (mijoz o'z chekini ko'radi)
export const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
  if (!order) return res.status(404).json({ message: 'Buyurtma topilmadi' })

  res.json(order)
})

// PATCH /api/orders/:id/status  (faqat oshxona)
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body
  const allowedFrom = ALLOWED_FROM[status]

  if (!allowedFrom) {
    return res.status(400).json({ message: "Noto'g'ri holat" })
  }

  const order = await Order.findOneAndUpdate(
    { _id: req.params.id, status: { $in: allowedFrom } },
    { status },
    { new: true }
  )

  if (!order) {
    const exists = await Order.exists({ _id: req.params.id })
    if (!exists) return res.status(404).json({ message: 'Buyurtma topilmadi' })

    return res.status(409).json({ message: "Holatni bu tartibda o'zgartirib bo'lmaydi" })
  }

  res.json(order)
})