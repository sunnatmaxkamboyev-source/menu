import mongoose from 'mongoose'

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Taom nomi kerak'],
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Kategoriya kerak'],
    },
    price: {
      type: Number,
      required: [true, 'Narx kerak'],
      min: [1, "Narx 0 dan katta bo'lishi kerak"],
    },
    desc: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      type: String,
      default: '',
      match: [/^\/uploads\/[\w-]+\.jpg$/, "Rasm manzili noto'g'ri"],
    },
  },
  { timestamps: true }
)

export default mongoose.model('Item', itemSchema)