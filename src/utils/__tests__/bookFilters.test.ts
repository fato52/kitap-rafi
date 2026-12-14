import { describe, expect, it } from 'vitest'
import type { Book } from '../../interfaces/Book'
import { filterAndSortBooks, getInitials, getProgress, getStats } from '../bookFilters'
import { DEFAULT_FILTERS } from '../constants'

const make = (overrides: Partial<Book>): Book => ({
  id: Math.random().toString(),
  title: 'Kitap',
  author: 'Yazar',
  genre: 'Roman',
  pageCount: 100,
  currentPage: 0,
  status: 'okunacak',
  rating: 0,
  notes: '',
  coverColor: 'indigo',
  createdAt: '2026-12-01T10:00:00.000Z',
  updatedAt: '2026-12-01T10:00:00.000Z',
  ...overrides,
})

const books = [
  make({ title: 'Çalıkuşu', author: 'Reşat Nuri Güntekin', rating: 4, status: 'okundu', currentPage: 100, createdAt: '2026-12-01T10:00:00.000Z' }),
  make({ title: 'İnce Memed', author: 'Yaşar Kemal', genre: 'Roman', rating: 5, status: 'okunuyor', currentPage: 50, createdAt: '2026-12-02T10:00:00.000Z' }),
  make({ title: 'Dune', author: 'Frank Herbert', genre: 'Bilim Kurgu', createdAt: '2026-12-03T10:00:00.000Z' }),
]

describe('filterAndSortBooks', () => {
  it('varsayılan olarak en son ekleneni başa alır', () => {
    expect(filterAndSortBooks(books, DEFAULT_FILTERS).map((b) => b.title)).toEqual(['Dune', 'İnce Memed', 'Çalıkuşu'])
  })

  it('Türkçe karakterlerle büyük/küçük harf duyarsız arama yapar', () => {
    const result = filterAndSortBooks(books, { ...DEFAULT_FILTERS, search: 'ince' })
    expect(result.map((b) => b.title)).toEqual(['İnce Memed'])
    expect(filterAndSortBooks(books, { ...DEFAULT_FILTERS, search: 'YAŞAR' })).toHaveLength(1)
  })

  it('duruma ve türe göre filtreler', () => {
    expect(filterAndSortBooks(books, { ...DEFAULT_FILTERS, status: 'okundu' }).map((b) => b.title)).toEqual(['Çalıkuşu'])
    expect(filterAndSortBooks(books, { ...DEFAULT_FILTERS, genre: 'Bilim Kurgu' }).map((b) => b.title)).toEqual(['Dune'])
  })

  it('Türkçe alfabeye göre ada göre sıralar', () => {
    const result = filterAndSortBooks(books, { ...DEFAULT_FILTERS, sortBy: 'baslik' })
    expect(result.map((b) => b.title)).toEqual(['Çalıkuşu', 'Dune', 'İnce Memed'])
  })

  it('puana ve ilerlemeye göre sıralar', () => {
    expect(filterAndSortBooks(books, { ...DEFAULT_FILTERS, sortBy: 'puan' })[0].title).toBe('İnce Memed')
    expect(filterAndSortBooks(books, { ...DEFAULT_FILTERS, sortBy: 'ilerleme' })[0].title).toBe('Çalıkuşu')
  })
})

describe('yardımcı fonksiyonlar', () => {
  it('ilerleme yüzdesini hesaplar', () => {
    expect(getProgress({ currentPage: 50, pageCount: 200 })).toBe(25)
    expect(getProgress({ currentPage: 10, pageCount: 0 })).toBe(0)
  })

  it('istatistikleri hesaplar', () => {
    const stats = getStats(books)
    expect(stats).toMatchObject({ total: 3, toRead: 1, reading: 1, finished: 1, pagesRead: 150 })
    expect(stats.averageRating).toBe(4.5)
  })

  it('kapak için baş harfleri üretir', () => {
    expect(getInitials('kürk mantolu madonna')).toBe('KM')
    expect(getInitials('İnce Memed')).toBe('İM')
  })
})
