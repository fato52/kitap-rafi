import type { Book, BookFormValues } from '../interfaces/Book'
import { createId } from '../utils/id'

/** Uygulama ilk kez açıldığında gösterilen örnek kitaplar */
const SAMPLE_VALUES: BookFormValues[] = [
  {
    title: 'Kürk Mantolu Madonna',
    author: 'Sabahattin Ali',
    genre: 'Roman',
    pageCount: 160,
    currentPage: 160,
    status: 'okundu',
    rating: 5,
    notes: 'Raif Efendi ile Maria Puder\'in hikâyesi. Tekrar okunacaklar listesinde.',
    coverColor: 'rose',
  },
  {
    title: 'Tutunamayanlar',
    author: 'Oğuz Atay',
    genre: 'Roman',
    pageCount: 724,
    currentPage: 310,
    status: 'okunuyor',
    rating: 0,
    notes: 'Her gün en az 20 sayfa hedefi.',
    coverColor: 'amber',
  },
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Yazılım',
    pageCount: 431,
    currentPage: 95,
    status: 'okunuyor',
    rating: 4,
    notes: 'Anlamlı isimlendirme ve küçük fonksiyonlar bölümleri çok faydalı.',
    coverColor: 'sky',
  },
  {
    title: 'Saatleri Ayarlama Enstitüsü',
    author: 'Ahmet Hamdi Tanpınar',
    genre: 'Roman',
    pageCount: 382,
    currentPage: 382,
    status: 'okundu',
    rating: 4,
    notes: '',
    coverColor: 'emerald',
  },
  {
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Bilim Kurgu',
    pageCount: 712,
    currentPage: 0,
    status: 'okunacak',
    rating: 0,
    notes: 'Filmden önce kitabı bitirmek istiyorum.',
    coverColor: 'violet',
  },
]

/** Örnek kitapları kimlik ve tarih bilgileriyle oluşturur */
export function createSampleBooks(now: Date = new Date()): Book[] {
  return SAMPLE_VALUES.map((values, index) => {
    // Sıralamanın anlamlı olması için her kitaba farklı bir eklenme zamanı verilir
    const date = new Date(now.getTime() - (SAMPLE_VALUES.length - index) * 60_000).toISOString()
    return { ...values, id: createId(), createdAt: date, updatedAt: date }
  })
}
