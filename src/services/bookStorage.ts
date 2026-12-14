import type { Book } from '../interfaces/Book'
import { COVER_COLORS, GENRES, STATUSES, STORAGE_KEY } from '../utils/constants'

/**
 * Kitapları tarayıcının LocalStorage alanında saklayan servis.
 * Uygulamanın "veritabanı" görevini görür.
 */

/** Okunan verinin geçerli bir kitap kaydı olup olmadığını kontrol eder */
function isBook(value: unknown): value is Book {
  if (typeof value !== 'object' || value === null) return false
  const b = value as Record<string, unknown>
  return (
    typeof b.id === 'string' &&
    typeof b.title === 'string' &&
    typeof b.author === 'string' &&
    GENRES.includes(b.genre as Book['genre']) &&
    STATUSES.includes(b.status as Book['status']) &&
    COVER_COLORS.includes(b.coverColor as Book['coverColor']) &&
    typeof b.pageCount === 'number' &&
    typeof b.currentPage === 'number' &&
    typeof b.rating === 'number' &&
    typeof b.notes === 'string' &&
    typeof b.createdAt === 'string' &&
    typeof b.updatedAt === 'string'
  )
}

/**
 * Kayıtlı kitapları okur.
 * Daha önce hiç kayıt yapılmamışsa `null` döner (ilk açılışta örnek veri yüklemek için).
 * Bozuk veri varsa geçersiz kayıtları atlar.
 */
export function loadBooks(storage: Storage = window.localStorage): Book[] | null {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (raw === null) return null
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isBook)
  } catch {
    return []
  }
}

/** Kitap listesini kaydeder */
export function saveBooks(books: Book[], storage: Storage = window.localStorage): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(books))
  } catch (error) {
    // Gizli sekme veya dolu depolama gibi durumlarda uygulama çökmesin
    console.error('Kitaplar kaydedilemedi:', error)
  }
}
