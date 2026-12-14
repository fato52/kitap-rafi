import { useContext } from 'react'
import { ToastContext } from '../context/toastContext'

/** Ekranda kısa bildirim göstermek için kullanılır */
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast, ToastProvider içinde kullanılmalıdır.')
  return context
}
