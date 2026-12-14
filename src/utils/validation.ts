import type { Book, BookFormErrors, BookFormValues } from '../interfaces/Book'
import { MAX_PAGE_COUNT } from './constants'

/**
 * Kitap formunu doğrular. Hata yoksa boş bir nesne döner.
 */
export function validateBook(values: BookFormValues): BookFormErrors {
  const errors: BookFormErrors = {}
  const title = values.title.trim()
  const author = values.author.trim()

  if (!title) errors.title = 'Kitap adı zorunludur.'
  else if (title.length < 2) errors.title = 'Kitap adı en az 2 karakter olmalıdır.'
  else if (title.length > 120) errors.title = 'Kitap adı en fazla 120 karakter olabilir.'

  if (!author) errors.author = 'Yazar adı zorunludur.'
  else if (author.length < 2) errors.author = 'Yazar adı en az 2 karakter olmalıdır.'
  else if (author.length > 80) errors.author = 'Yazar adı en fazla 80 karakter olabilir.'

  if (!Number.isInteger(values.pageCount) || values.pageCount < 1) {
    errors.pageCount = 'Sayfa sayısı 1 veya daha büyük bir tam sayı olmalıdır.'
  } else if (values.pageCount > MAX_PAGE_COUNT) {
    errors.pageCount = `Sayfa sayısı en fazla ${MAX_PAGE_COUNT} olabilir.`
  }

  if (!Number.isInteger(values.currentPage) || values.currentPage < 0) {
    errors.currentPage = 'Okunan sayfa 0 veya daha büyük bir tam sayı olmalıdır.'
  } else if (!errors.pageCount && values.currentPage > values.pageCount) {
    errors.currentPage = 'Okunan sayfa, toplam sayfa sayısından büyük olamaz.'
  }

  if (!Number.isInteger(values.rating) || values.rating < 0 || values.rating > 5) {
    errors.rating = 'Puan 0 ile 5 arasında olmalıdır.'
  }

  if (values.notes.length > 500) errors.notes = 'Not en fazla 500 karakter olabilir.'

  return errors
}

/** Kaydetmeden önce metin alanlarındaki gereksiz boşlukları temizler */
export function normalizeBook(values: BookFormValues): BookFormValues {
  return {
    ...values,
    title: values.title.trim().replace(/\s+/g, ' '),
    author: values.author.trim().replace(/\s+/g, ' '),
    notes: values.notes.trim(),
  }
}

/** Kayıtlı bir kitaptan, düzenleme formunun başlangıç değerlerini üretir */
export function toFormValues(book: Book): BookFormValues {
  const { title, author, genre, pageCount, currentPage, status, rating, notes, coverColor } = book
  return { title, author, genre, pageCount, currentPage, status, rating, notes, coverColor }
}
