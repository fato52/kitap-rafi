import type { Book } from '../interfaces/Book'
import type { BookFilters, BookStats } from '../interfaces/Filters'

const collator = new Intl.Collator('tr', { sensitivity: 'base' })

/** Türkçe karakterleri dikkate alarak küçük harfe çevirir */
const normalize = (text: string) => text.toLocaleLowerCase('tr').trim()

/** Okuma ilerlemesini yüzde olarak hesaplar (0-100) */
export function getProgress(book: Pick<Book, 'currentPage' | 'pageCount'>): number {
  if (book.pageCount <= 0) return 0
  return Math.min(100, Math.round((book.currentPage / book.pageCount) * 100))
}

/** Arama, durum/tür filtresi ve sıralamayı uygular */
export function filterAndSortBooks(books: Book[], filters: BookFilters): Book[] {
  const query = normalize(filters.search)

  const filtered = books.filter((book) => {
    if (filters.status !== 'tumu' && book.status !== filters.status) return false
    if (filters.genre !== 'tumu' && book.genre !== filters.genre) return false
    if (!query) return true
    return normalize(book.title).includes(query) || normalize(book.author).includes(query)
  })

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case 'eski':
        return a.createdAt.localeCompare(b.createdAt)
      case 'baslik':
        return collator.compare(a.title, b.title)
      case 'yazar':
        return collator.compare(a.author, b.author) || collator.compare(a.title, b.title)
      case 'puan':
        return b.rating - a.rating || collator.compare(a.title, b.title)
      case 'ilerleme':
        return getProgress(b) - getProgress(a) || collator.compare(a.title, b.title)
      case 'yeni':
      default:
        return b.createdAt.localeCompare(a.createdAt)
    }
  })
}

/** İstatistik kartları için özet değerleri hesaplar */
export function getStats(books: Book[]): BookStats {
  const rated = books.filter((b) => b.rating > 0)
  return {
    total: books.length,
    toRead: books.filter((b) => b.status === 'okunacak').length,
    reading: books.filter((b) => b.status === 'okunuyor').length,
    finished: books.filter((b) => b.status === 'okundu').length,
    pagesRead: books.reduce((sum, b) => sum + b.currentPage, 0),
    averageRating: rated.length ? rated.reduce((sum, b) => sum + b.rating, 0) / rated.length : 0,
  }
}

/** Kitap adının baş harflerini kapakta göstermek için üretir */
export function getInitials(title: string): string {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toLocaleUpperCase('tr'))
    .join('')
}
