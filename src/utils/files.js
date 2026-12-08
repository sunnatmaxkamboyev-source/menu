import path from 'node:path'
import fs from 'node:fs/promises'
import { UPLOADS_DIR } from '../config/paths.js'

export async function removeUploadedFile(url) {
  if (typeof url !== 'string' || !url.startsWith('/uploads/')) return

  // path.basename papkadan chiqib ketishning oldini oladi
  const file = path.basename(url)

  try {
    await fs.unlink(path.join(UPLOADS_DIR, file))
  } catch {
    // fayl allaqachon yo'q bo'lsa muammo emas
  }
}