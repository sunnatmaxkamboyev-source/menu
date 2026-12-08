import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Kategoriya nomi kerak'],
      trim: true,
    },
  },
  { timestamps: true }
)

// "Salat" va "salat" bir xil hisoblanadi (katta-kichik harf farqsiz)
categorySchema.index({ name: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } })

export default mongoose.model('Category', categorySchema)