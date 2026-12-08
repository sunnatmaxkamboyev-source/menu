import mongoose from 'mongoose'

export const ORDER_STATUSES = ['yangi', 'tayyorlanmoqda', 'tayyor', 'topshirildi', 'bekor']

const orderItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true },
  },
  { _id: false }
)

const orderSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true },
    day: { type: String, required: true }, // 2026-12-07 ko'rinishida, raqam har kuni 1 dan boshlanadi
    table: { type: String, required: true },
    items: {
      type: [orderItemSchema],
      validate: [(v) => v.length > 0, "Buyurtma bo'sh bo'lmasligi kerak"],
    },
    total: { type: Number, required: true },
    status: { type: String, enum: ORDER_STATUSES, default: 'yangi' },
  },
  { timestamps: true }
)

orderSchema.index({ day: 1, number: 1 }, { unique: true })

export default mongoose.model('Order', orderSchema)