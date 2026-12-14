/**
 * Kitap veri modeli ve ilgili tipler.
 * Uygulamadaki tüm kitap kayıtları bu arayüzlere göre tutulur.
 */

/** Bir kitabın okuma durumu */
export type ReadingStatus = 'okunacak' | 'okunuyor' | 'okundu'

/** Uygulamada seçilebilen kitap türleri */
export type Genre =
  | 'Roman'
  | 'Bilim Kurgu'
  | 'Fantastik'
  | 'Polisiye'
  | 'Tarih'
  | 'Bilim'
  | 'Felsefe'
  | 'Kişisel Gelişim'
  | 'Biyografi'
  | 'Şiir'
  | 'Yazılım'
  | 'Diğer'

/** LocalStorage'da saklanan kitap kaydı */
export interface Book {
  id: string
  title: string
  author: string
  genre: Genre
  pageCount: number
  currentPage: number
  status: ReadingStatus
  /** 0 = puanlanmadı, 1-5 arası yıldız */
  rating: number
  notes: string
  coverColor: CoverColor
  createdAt: string
  updatedAt: string
}

/** Kapak rengi seçenekleri (Tailwind renk aileleri) */
export type CoverColor = 'indigo' | 'rose' | 'amber' | 'emerald' | 'sky' | 'violet' | 'slate'

/** Form üzerinden girilen değerler (sistem alanları hariç) */
export type BookFormValues = Omit<Book, 'id' | 'createdAt' | 'updatedAt'>

/** Form doğrulama hataları: alan adı -> hata mesajı */
export type BookFormErrors = Partial<Record<keyof BookFormValues, string>>
