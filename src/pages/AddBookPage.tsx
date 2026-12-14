import { useNavigate } from 'react-router'
import { BookForm } from '../components/books/BookForm'
import { PageHeader } from '../components/layout/PageHeader'
import { useBooks } from '../hooks/useBooks'
import { useToast } from '../hooks/useToast'
import type { BookFormValues } from '../interfaces/Book'
import { EMPTY_FORM } from '../utils/constants'

/** EKLEME işleminin yapıldığı sayfa */
export function AddBookPage() {
  const { addBook } = useBooks()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = (values: BookFormValues) => {
    const book = addBook(values)
    showToast(`“${book.title}” kitaplığına eklendi.`)
    navigate('/')
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Yeni Kitap Ekle" description="Kitabın bilgilerini gir, kitaplığına ekleyelim." />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <BookForm initialValues={EMPTY_FORM} submitLabel="Kitabı Ekle" onSubmit={handleSubmit} onCancel={() => navigate('/')} />
      </div>
    </div>
  )
}
