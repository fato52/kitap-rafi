import type { Book, BookFormValues } from './Book'

/** Kitap listesi üzerinde yapılabilen işlemler (reducer action'ları) */
export type BooksAction =
  | { type: 'add'; book: Book }
  | { type: 'update'; id: string; values: BookFormValues; updatedAt: string }
  | { type: 'delete'; id: string }
  | { type: 'replaceAll'; books: Book[] }

/** BooksContext üzerinden bileşenlere sunulan değerler */
export interface BooksContextValue {
  books: Book[]
  addBook: (values: BookFormValues) => Book
  updateBook: (id: string, values: BookFormValues) => void
  deleteBook: (id: string) => void
  getBook: (id: string) => Book | undefined
  loadSampleBooks: () => void
}
