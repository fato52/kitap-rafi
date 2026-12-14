import { describe, expect, it } from 'vitest'
import { createSampleBooks } from '../../data/sampleBooks'
import { STORAGE_KEY } from '../../utils/constants'
import { loadBooks, saveBooks } from '../bookStorage'

describe('bookStorage', () => {
  it('hiç kayıt yoksa null döner', () => {
    expect(loadBooks()).toBeNull()
  })

  it('kaydedilen kitapları geri okur', () => {
    const books = createSampleBooks()
    saveBooks(books)
    expect(loadBooks()).toEqual(books)
  })

  it('bozuk JSON verisinde boş liste döner', () => {
    localStorage.setItem(STORAGE_KEY, '{bozuk')
    expect(loadBooks()).toEqual([])
  })

  it('geçersiz kayıtları atlar', () => {
    const [book] = createSampleBooks()
    localStorage.setItem(STORAGE_KEY, JSON.stringify([book, { title: 'eksik alanlı kayıt' }, null]))
    expect(loadBooks()).toEqual([book])
  })
})
