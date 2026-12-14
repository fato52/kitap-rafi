import { useCallback, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { createSampleBooks } from '../data/sampleBooks'
import type { Book, BookFormValues } from '../interfaces/Book'
import type { BooksContextValue } from '../interfaces/BooksState'
import { loadBooks, saveBooks } from '../services/bookStorage'
import { createId } from '../utils/id'
import { normalizeBook } from '../utils/validation'
import { BooksContext } from './booksContext'
import { booksReducer } from './booksReducer'

/** İlk açılışta LocalStorage'daki kitapları, hiç kayıt yoksa örnek kitapları yükler */
function initBooks(): Book[] {
  return loadBooks() ?? createSampleBooks()
}

export function BooksProvider({ children }: { children: ReactNode }) {
  const [books, dispatch] = useReducer(booksReducer, undefined, initBooks)

  // Liste her değiştiğinde LocalStorage'a yazılır
  useEffect(() => {
    saveBooks(books)
  }, [books])

  const addBook = useCallback((values: BookFormValues) => {
    const now = new Date().toISOString()
    const book: Book = { ...normalizeBook(values), id: createId(), createdAt: now, updatedAt: now }
    dispatch({ type: 'add', book })
    return book
  }, [])

  const updateBook = useCallback((id: string, values: BookFormValues) => {
    dispatch({ type: 'update', id, values: normalizeBook(values), updatedAt: new Date().toISOString() })
  }, [])

  const deleteBook = useCallback((id: string) => {
    dispatch({ type: 'delete', id })
  }, [])

  const getBook = useCallback((id: string) => books.find((book) => book.id === id), [books])

  const loadSampleBooks = useCallback(() => {
    dispatch({ type: 'replaceAll', books: createSampleBooks() })
  }, [])

  const value = useMemo<BooksContextValue>(
    () => ({ books, addBook, updateBook, deleteBook, getBook, loadSampleBooks }),
    [books, addBook, updateBook, deleteBook, getBook, loadSampleBooks],
  )

  return <BooksContext.Provider value={value}>{children}</BooksContext.Provider>
}
