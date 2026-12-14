import type { Book } from '../interfaces/Book'
import type { BooksAction } from '../interfaces/BooksState'

/**
 * Kitap listesi üzerindeki tüm değişiklikler bu saf fonksiyondan geçer.
 * Ekle, Güncelle, Sil işlemleri burada tanımlıdır.
 */
export function booksReducer(state: Book[], action: BooksAction): Book[] {
  switch (action.type) {
    case 'add':
      return [...state, action.book]
    case 'update':
      return state.map((book) =>
        book.id === action.id ? { ...book, ...action.values, updatedAt: action.updatedAt } : book,
      )
    case 'delete':
      return state.filter((book) => book.id !== action.id)
    case 'replaceAll':
      return action.books
    default:
      return state
  }
}
