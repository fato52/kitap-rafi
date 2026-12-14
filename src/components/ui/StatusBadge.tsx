import type { ReadingStatus } from '../../interfaces/Book'
import { STATUS_LABELS } from '../../utils/constants'

const STYLES: Record<ReadingStatus, string> = {
  okunacak: 'bg-slate-100 text-slate-700 ring-slate-200',
  okunuyor: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  okundu: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
}

export function StatusBadge({ status }: { status: ReadingStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  )
}
