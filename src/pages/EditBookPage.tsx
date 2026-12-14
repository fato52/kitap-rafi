import { ArrowLeft, SearchX } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router'
import { BookForm } from '../components/books/BookForm'
import { PageHeader } from '../components/layout/PageHeader'
import { EmptyState } from '../components/ui/EmptyState'
import { useBooks } from '../hooks/useBooks'
import { useToast } from '../hooks/useToast'
import type { BookFormValues } from '../interfaces/Book'
import { toFormValues } from '../utils/validation'

/** GÜNCELLEME işleminin yapıldığı sayfa */
export function EditBookPage() {
  const { id = '' } = useParams()
  const { getBook, updateBook } = useBooks()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const book = getBook(id)

  if (!book) {
    return (
      <EmptyState
        icon={SearchX}
        title="Kitap bulunamadı"
        description="Aradığın kitap silinmiş ya da bağlantı hatalı olabilir."
      >
        <Link to="/" className="btn btn-primary">
          <ArrowLeft className="size-4" aria-hidden />
          Kitaplarıma dön
        </Link>
      </EmptyState>
    )
  }

  const handleSubmit = (values: BookFormValues) => {
    updateBook(book.id, values)
    showToast(`“${values.title.trim()}” güncellendi.`)
    navigate('/')
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Kitabı Düzenle" description={`“${book.title}” kitabının bilgilerini güncelle.`} />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <BookForm
          key={book.id}
          initialValues={toFormValues(book)}
          submitLabel="Değişiklikleri Kaydet"
          onSubmit={handleSubmit}
          onCancel={() => navigate('/')}
        />
      </div>
    </div>
  )
}
