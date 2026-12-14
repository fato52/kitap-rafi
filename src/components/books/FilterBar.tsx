import { RotateCcw, Search } from 'lucide-react'
import type { BookFilters, SortOption } from '../../interfaces/Filters'
import { DEFAULT_FILTERS, GENRES, SORT_LABELS, STATUS_LABELS, STATUSES } from '../../utils/constants'

interface FilterBarProps {
  filters: BookFilters
  onChange: (filters: BookFilters) => void
  resultCount: number
}

/** Arama, durum/tür filtresi ve sıralama kontrolleri */
export function FilterBar({ filters, onChange, resultCount }: FilterBarProps) {
  const isFiltered =
    filters.search !== DEFAULT_FILTERS.search ||
    filters.status !== DEFAULT_FILTERS.status ||
    filters.genre !== DEFAULT_FILTERS.genre

  const update = <K extends keyof BookFilters>(key: K, value: BookFilters[K]) => onChange({ ...filters, [key]: value })

  return (
    <section aria-label="Filtreler" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-[1fr_auto_auto_auto]">
        <label className="relative block">
          <span className="sr-only">Kitap veya yazar ara</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
            placeholder="Kitap adı veya yazar ara..."
            className="input pl-9"
          />
        </label>

        <label className="block">
          <span className="sr-only">Duruma göre filtrele</span>
          <select
            value={filters.status}
            onChange={(e) => update('status', e.target.value as BookFilters['status'])}
            className="input"
          >
            <option value="tumu">Tüm durumlar</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="sr-only">Türe göre filtrele</span>
          <select
            value={filters.genre}
            onChange={(e) => update('genre', e.target.value as BookFilters['genre'])}
            className="input"
          >
            <option value="tumu">Tüm türler</option>
            {GENRES.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="sr-only">Sırala</span>
          <select
            value={filters.sortBy}
            onChange={(e) => update('sortBy', e.target.value as SortOption)}
            className="input"
          >
            {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
              <option key={option} value={option}>
                {SORT_LABELS[option]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm">
        <p className="text-slate-500" aria-live="polite">
          <span className="font-semibold text-slate-700">{resultCount}</span> kitap listeleniyor
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={() => onChange({ ...DEFAULT_FILTERS, sortBy: filters.sortBy })}
            className="inline-flex items-center gap-1.5 font-medium text-indigo-600 hover:text-indigo-700"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            Filtreleri temizle
          </button>
        )}
      </div>
    </section>
  )
}
