import Category from '../models/Category.js'
import Item from '../models/Item.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// GET /api/categories
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ createdAt: 1 })
  res.json(categories)
})

// POST /api/categories
export const createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create({ name: req.body.name })
  res.status(201).json(category)
})

// DELETE /api/categories/:id
export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id)
  if (!category) {
    return res.status(404).json({ message: 'Kategoriya topilmadi' })
  }

  const count = await Item.countDocuments({ category: category._id })
  if (count > 0) {
    return res.status(400).json({
      message: `"${category.name}" ichida ${count} ta taom bor. Avval ularni boshqa kategoriyaga o'tkazing yoki o'chiring`,
    })
  }

  await category.deleteOne()
  res.json({ message: "Kategoriya o'chirildi" })
})