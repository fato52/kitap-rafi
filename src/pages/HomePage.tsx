import { BookPlus, SearchX, Sparkles } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { BookCard } from '../components/books/BookCard'
import { FilterBar } from '../components/books/FilterBar'
import { StatsCards } from '../components/books/StatsCards'
import { PageHeader } from '../components/layout/PageHeader'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { useBooks } from '../hooks/useBooks'
import { useToast } from '../hooks/useToast'
import type { Book } from '../interfaces/Book'
import type { BookFilters } from '../interfaces/Filters'
import { filterAndSortBooks, getStats } from '../utils/bookFilters'
import { DEFAULT_FILTERS } from '../utils/constants'

/** LİSTELEME ve SİLME işlemlerinin yapıldığı ana sayfa */
export function HomePage() {
  const { books, deleteBook, loadSampleBooks } = useBooks()
  const { showToast } = useToast()
  const [filters, setFilters] = useState<BookFilters>(DEFAULT_FILTERS)
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null)

  const visibleBooks = useMemo(() => filterAndSortBooks(books, filters), [books, filters])
  const stats = useMemo(() => getStats(books), [books])

  const closeDialog = useCallback(() => setBookToDelete(null), [])

  const confirmDelete = () => {
    if (!bookToDelete) return
    deleteBook(bookToDelete.id)
    showToast(`“${bookToDelete.title}” kitaplığından silindi.`, 'info')
    setBookToDelete(null)
  }

  const handleLoadSamples = () => {
    loadSampleBooks()
    showToast('Örnek kitaplar yüklendi.')
  }

  return (
    <>
      <PageHeader
        title="Kitaplarım"
        description="Okuduğun, okumakta olduğun ve okumak istediğin kitapları tek yerden takip et."
      />

      {books.length === 0 ? (
        <EmptyState
          icon={BookPlus}
          title="Kitaplığın henüz boş"
          description="İlk kitabını ekleyerek okuma yolculuğunu takip etmeye başla ya da uygulamayı denemek için örnek kitapları yükle."
        >
          <Link to="/ekle" className="btn btn-primary">
            <BookPlus className="size-4" aria-hidden />
            İlk kitabını ekle
          </Link>
          <button type="button" onClick={handleLoadSamples} className="btn btn-secondary">
            <Sparkles className="size-4" aria-hidden />
            Örnek kitapları yükle
          </button>
        </EmptyState>
      ) : (
        <div className="space-y-6">
          <StatsCards stats={stats} />
          <FilterBar filters={filters} onChange={setFilters} resultCount={visibleBooks.length} />

          {visibleBooks.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Eşleşen kitap bulunamadı"
              description="Arama kelimesini veya filtreleri değiştirerek tekrar deneyebilirsin."
            >
              <button
                type="button"
                onClick={() => setFilters({ ...DEFAULT_FILTERS, sortBy: filters.sortBy })}
                className="btn btn-secondary"
              >
                Filtreleri temizle
              </button>
            </EmptyState>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Kitap listesi">
              {visibleBooks.map((book) => (
                <li key={book.id} className="flex">
                  <div className="w-full [&>article]:h-full">
                    <BookCard book={book} onDelete={setBookToDelete} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <ConfirmDialog
        open={bookToDelete !== null}
        title="Kitabı sil"
        description={
          bookToDelete
            ? `“${bookToDelete.title}” kitabını silmek istediğine emin misin? Bu işlem geri alınamaz.`
            : ''
        }
        confirmLabel="Evet, sil"
        onConfirm={confirmDelete}
        onCancel={closeDialog}
      />
    </>
  )
}
