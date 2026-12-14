import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { ToastContainer } from '../components/ui/ToastContainer'
import type { Toast, ToastType } from '../interfaces/Toast'
import { createId } from '../utils/id'
import { ToastContext } from './toastContext'

const TOAST_DURATION = 3500

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message: string, type: ToastType = 'success') => {
      const id = createId()
      setToasts((current) => [...current, { id, message, type }])
      window.setTimeout(() => dismiss(id), TOAST_DURATION)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}
