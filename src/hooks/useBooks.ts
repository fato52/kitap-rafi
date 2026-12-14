import { useContext } from 'react'
import { BooksContext } from '../context/booksContext'

/** Kitap verisine ve CRUD fonksiyonlarına erişim sağlar */
export function useBooks() {
  const context = useContext(BooksContext)
  if (!context) throw new Error('useBooks, BooksProvider içinde kullanılmalıdır.')
  return context
}
