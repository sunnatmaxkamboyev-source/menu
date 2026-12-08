import Item from '../models/Item.js'
import Category from '../models/Category.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { removeUploadedFile } from '../utils/files.js'

// GET /api/items            (hammasi)
// GET /api/items?category=ID (bitta kategoriya)
export const getItems = asyncHandler(async (req, res) => {
  const filter = {}
  if (req.query.category) filter.category = req.query.category

  const items = await Item.find(filter).sort({ createdAt: 1 })
  res.json(items)
})

// POST /api/items
export const createItem = asyncHandler(async (req, res) => {
  const { name, category, price, desc, image } = req.body

  if (category) {
    const exists = await Category.exists({ _id: category })
    if (!exists) return res.status(400).json({ message: "Bunday kategoriya yo'q" })
  }

  const item = await Item.create({ name, category, price, desc, image })
  res.status(201).json(item)
})

// PUT /api/items/:id
export const updateItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id)
  if (!item) return res.status(404).json({ message: 'Taom topilmadi' })

  const { name, category, price, desc, image } = req.body

  if (category) {
    const exists = await Category.exists({ _id: category })
    if (!exists) return res.status(400).json({ message: "Bunday kategoriya yo'q" })
  }

  const oldImage = item.image

  if (name !== undefined) item.name = name
  if (category !== undefined) item.category = category
  if (price !== undefined) item.price = price
  if (desc !== undefined) item.desc = desc
  if (image !== undefined) item.image = image

  await item.save()

  // Rasm almashgan bo'lsa eskisini o'chiramiz
  if (image !== undefined && oldImage && oldImage !== item.image) {
    await removeUploadedFile(oldImage)
  }

  res.json(item)
})

// DELETE /api/items/:id
export const deleteItem = asyncHandler(async (req, res) => {
  const item = await Item.findByIdAndDelete(req.params.id)
  if (!item) return res.status(404).json({ message: 'Taom topilmadi' })

  await removeUploadedFile(item.image)

  res.json({ message: "Taom o'chirildi" })
})