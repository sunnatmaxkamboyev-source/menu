import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

export const UPLOADS_DIR = path.join(root, 'uploads')

fs.mkdirSync(UPLOADS_DIR, { recursive: true })