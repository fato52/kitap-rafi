import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'
import type { Toast } from '../../interfaces/Toast'

interface ToastContainerProps {
  toasts: Toast[]
  onDismiss: (id: string) => void
}

const STYLES = {
  success: { icon: CircleCheck, className: 'border-emerald-200 bg-emerald-50 text-emerald-800' },
  error: { icon: CircleAlert, className: 'border-rose-200 bg-rose-50 text-rose-800' },
  info: { icon: Info, className: 'border-sky-200 bg-sky-50 text-sky-800' },
}

/** Ekranın sağ altında işlem sonuçlarını gösteren bildirimler */
export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6"
    >
      {toasts.map((toast) => {
        const { icon: Icon, className } = STYLES[toast.type]
        return (
          <div
            key={toast.id}
            className={`toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg ${className}`}
          >
            <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
            <p className="flex-1 font-medium">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="rounded p-0.5 opacity-60 transition hover:opacity-100"
              aria-label="Bildirimi kapat"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        )
      })}
    </div>
  )
}
