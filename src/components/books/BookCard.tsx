import { Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import type { Book } from '../../interfaces/Book'
import { getInitials, getProgress } from '../../utils/bookFilters'
import { COVER_CLASSES } from '../../utils/constants'
import { ProgressBar } from '../ui/ProgressBar'
import { RatingStars } from '../ui/RatingStars'
import { StatusBadge } from '../ui/StatusBadge'

interface BookCardProps {
  book: Book
  onDelete: (book: Book) => void
}

const dateFormatter = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' })

/** Listeleme ekranında tek bir kitabı gösteren kart */
export function BookCard({ book, onDelete }: BookCardProps) {
  const progress = getProgress(book)

  return (
    <article
      aria-label={book.title}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex gap-4 p-5">
        <div
          aria-hidden
          className={`relative flex h-28 w-20 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-2xl font-bold text-white shadow-md ${COVER_CLASSES[book.coverColor]}`}
        >
          <span className="absolute inset-y-0 left-1.5 w-px bg-white/30" />
          {getInitials(book.title)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <StatusBadge status={book.status} />
            <span className="text-xs font-medium text-slate-500">{book.genre}</span>
          </div>
          <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug text-slate-900" title={book.title}>
            {book.title}
          </h3>
          <p className="truncate text-sm text-slate-600">{book.author}</p>
          <div className="mt-2">
            <RatingStars value={book.rating} />
          </div>
        </div>
      </div>

      <div className="space-y-1.5 px-5">
        <div className="flex justify-between text-xs text-slate-500">
          <span>
            {book.currentPage} / {book.pageCount} sayfa
          </span>
          <span className="font-semibold text-slate-700">%{progress}</span>
        </div>
        <ProgressBar value={progress} label={`${book.title} okuma ilerlemesi`} />
      </div>

      {book.notes && <p className="mx-5 mt-3 line-clamp-2 text-sm italic text-slate-600">“{book.notes}”</p>}

      <div className="flex-1" />
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 px-5 py-3">
        <time dateTime={book.updatedAt} className="text-xs text-slate-400">
          {dateFormatter.format(new Date(book.updatedAt))}
        </time>
        <div className="flex gap-1">
          <Link
            to={`/duzenle/${book.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
            aria-label={`${book.title} kitabını düzenle`}
          >
            <Pencil className="size-4" aria-hidden />
            Düzenle
          </Link>
          <button
            type="button"
            onClick={() => onDelete(book)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
            aria-label={`${book.title} kitabını sil`}
          >
            <Trash2 className="size-4" aria-hidden />
            Sil
          </button>
        </div>
      </div>
    </article>
  )
}
