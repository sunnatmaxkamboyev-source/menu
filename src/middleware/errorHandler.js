export function notFound(req, res) {
  res.status(404).json({ message: "Yo'l topilmadi" })
}

export function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ')
    return res.status(400).json({ message })
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ message: "Noto'g'ri ID" })
  }

  if (err.code === 11000) {
    return res.status(409).json({ message: 'Bunday yozuv allaqachon bor' })
  }

  // Rasm yuklash xatolari
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'Rasm hajmi 5 MB dan oshmasligi kerak' })
    }
    return res.status(400).json({ message: "Rasm yuborishda xato. Maydon nomi 'image' bo'lsin" })
  }

  if (err.message === 'INVALID_TYPE') {
    return res.status(400).json({ message: 'Faqat JPG, PNG yoki WEBP rasm yuklash mumkin' })
  }

  console.error(err)
  res.status(500).json({ message: 'Server xatosi' })
}