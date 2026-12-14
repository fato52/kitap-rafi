import type { BookFormValues, CoverColor, Genre, ReadingStatus } from '../interfaces/Book'
import type { BookFilters, SortOption } from '../interfaces/Filters'

export const STORAGE_KEY = 'kitap-rafi:books'

export const GENRES: Genre[] = [
  'Roman',
  'Bilim Kurgu',
  'Fantastik',
  'Polisiye',
  'Tarih',
  'Bilim',
  'Felsefe',
  'Kişisel Gelişim',
  'Biyografi',
  'Şiir',
  'Yazılım',
  'Diğer',
]

export const STATUS_LABELS: Record<ReadingStatus, string> = {
  okunacak: 'Okunacak',
  okunuyor: 'Okunuyor',
  okundu: 'Okundu',
}

export const STATUSES = Object.keys(STATUS_LABELS) as ReadingStatus[]

export const SORT_LABELS: Record<SortOption, string> = {
  yeni: 'En son eklenen',
  eski: 'İlk eklenen',
  baslik: 'Kitap adı (A-Z)',
  yazar: 'Yazar (A-Z)',
  puan: 'En yüksek puan',
  ilerleme: 'Okuma ilerlemesi',
}

export const COVER_COLORS: CoverColor[] = ['indigo', 'rose', 'amber', 'emerald', 'sky', 'violet', 'slate']

/** Tailwind sınıfları derleme anında bulunabilsin diye tam sınıf adları burada yazılı */
export const COVER_CLASSES: Record<CoverColor, string> = {
  indigo: 'from-indigo-500 to-indigo-700',
  rose: 'from-rose-400 to-rose-600',
  amber: 'from-amber-400 to-orange-500',
  emerald: 'from-emerald-400 to-emerald-600',
  sky: 'from-sky-400 to-sky-600',
  violet: 'from-violet-500 to-fuchsia-600',
  slate: 'from-slate-500 to-slate-700',
}

export const COVER_LABELS: Record<CoverColor, string> = {
  indigo: 'Lacivert',
  rose: 'Gül',
  amber: 'Turuncu',
  emerald: 'Yeşil',
  sky: 'Mavi',
  violet: 'Mor',
  slate: 'Gri',
}

export const MAX_PAGE_COUNT = 10000

export const EMPTY_FORM: BookFormValues = {
  title: '',
  author: '',
  genre: 'Roman',
  pageCount: 0,
  currentPage: 0,
  status: 'okunacak',
  rating: 0,
  notes: '',
  coverColor: 'indigo',
}

export const DEFAULT_FILTERS: BookFilters = {
  search: '',
  status: 'tumu',
  genre: 'tumu',
  sortBy: 'yeni',
}
