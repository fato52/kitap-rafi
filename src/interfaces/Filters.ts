import type { Genre, ReadingStatus } from './Book'

/** Listeleme ekranındaki sıralama seçenekleri */
export type SortOption = 'yeni' | 'eski' | 'baslik' | 'yazar' | 'puan' | 'ilerleme'

/** Listeleme ekranındaki arama, filtre ve sıralama durumu */
export interface BookFilters {
  search: string
  status: ReadingStatus | 'tumu'
  genre: Genre | 'tumu'
  sortBy: SortOption
}

/** Üstteki istatistik kartlarında gösterilen özet bilgiler */
export interface BookStats {
  total: number
  toRead: number
  reading: number
  finished: number
  pagesRead: number
  averageRating: number
}
