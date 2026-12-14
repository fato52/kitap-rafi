import { BookCopy, BookOpen, BookOpenCheck, FileText } from 'lucide-react'
import type { BookStats } from '../../interfaces/Filters'

/** Kitaplığın özet istatistiklerini gösteren kartlar */
export function StatsCards({ stats }: { stats: BookStats }) {
  const items = [
    { label: 'Toplam kitap', value: stats.total, icon: BookCopy, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Okunuyor', value: stats.reading, icon: BookOpen, color: 'bg-amber-50 text-amber-600' },
    { label: 'Okundu', value: stats.finished, icon: BookOpenCheck, color: 'bg-emerald-50 text-emerald-600' },
    {
      label: 'Okunan sayfa',
      value: stats.pagesRead.toLocaleString('tr-TR'),
      icon: FileText,
      color: 'bg-sky-50 text-sky-600',
    },
  ]

  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${color}`}>
            <Icon className="size-5" aria-hidden />
          </div>
          <div className="min-w-0">
            <dt className="truncate text-xs font-medium text-slate-500">{label}</dt>
            <dd className="text-xl font-bold text-slate-900">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
