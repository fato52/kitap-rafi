import { describe, expect, it } from 'vitest'
import type { BookFormValues } from '../../interfaces/Book'
import { normalizeBook, validateBook } from '../validation'

const valid: BookFormValues = {
  title: 'Sefiller',
  author: 'Victor Hugo',
  genre: 'Roman',
  pageCount: 500,
  currentPage: 120,
  status: 'okunuyor',
  rating: 4,
  notes: '',
  coverColor: 'indigo',
}

describe('validateBook', () => {
  it('geçerli bir kitap için hata döndürmez', () => {
    expect(validateBook(valid)).toEqual({})
  })

  it('kitap adı ve yazar boşsa hata verir', () => {
    const errors = validateBook({ ...valid, title: '   ', author: '' })
    expect(errors.title).toBe('Kitap adı zorunludur.')
    expect(errors.author).toBe('Yazar adı zorunludur.')
  })

  it('sayfa sayısı geçersizse hata verir', () => {
    expect(validateBook({ ...valid, pageCount: 0 }).pageCount).toBeDefined()
    expect(validateBook({ ...valid, pageCount: Number.NaN }).pageCount).toBeDefined()
    expect(validateBook({ ...valid, pageCount: 12.5 }).pageCount).toBeDefined()
    expect(validateBook({ ...valid, pageCount: 20000 }).pageCount).toMatch(/en fazla/)
  })

  it('okunan sayfa toplam sayfadan büyük olamaz', () => {
    expect(validateBook({ ...valid, currentPage: 501 }).currentPage).toMatch(/büyük olamaz/)
    expect(validateBook({ ...valid, currentPage: -1 }).currentPage).toBeDefined()
  })

  it('puan 0-5 aralığı dışındaysa hata verir', () => {
    expect(validateBook({ ...valid, rating: 6 }).rating).toBeDefined()
  })

  it('500 karakterden uzun notu kabul etmez', () => {
    expect(validateBook({ ...valid, notes: 'a'.repeat(501) }).notes).toBeDefined()
  })
})

describe('normalizeBook', () => {
  it('metin alanlarındaki fazla boşlukları temizler', () => {
    const result = normalizeBook({ ...valid, title: '  Suç   ve  Ceza ', author: ' Dostoyevski ', notes: ' not ' })
    expect(result.title).toBe('Suç ve Ceza')
    expect(result.author).toBe('Dostoyevski')
    expect(result.notes).toBe('not')
  })
})
