import { describe, expect, it } from 'vitest'
import { createSampleBooks } from '../../data/sampleBooks'
import { toFormValues } from '../../utils/validation'
import { booksReducer } from '../booksReducer'

describe('booksReducer', () => {
  const [first, second, ...rest] = createSampleBooks()

  it('kitap ekler', () => {
    expect(booksReducer([first], { type: 'add', book: second })).toEqual([first, second])
  })

  it('sadece ilgili kitabı günceller', () => {
    const updatedAt = '2026-12-13T12:00:00.000Z'
    const state = booksReducer([first, second], {
      type: 'update',
      id: second.id,
      values: { ...toFormValues(second), title: 'Yeni Ad' },
      updatedAt,
    })
    expect(state[0]).toBe(first)
    expect(state[1]).toMatchObject({ id: second.id, title: 'Yeni Ad', updatedAt, createdAt: second.createdAt })
  })

  it('kitap siler', () => {
    expect(booksReducer([first, second], { type: 'delete', id: first.id })).toEqual([second])
  })

  it('listeyi tamamen değiştirir', () => {
    expect(booksReducer([first], { type: 'replaceAll', books: rest })).toEqual(rest)
  })
})
