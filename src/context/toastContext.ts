import { createContext } from 'react'
import type { ToastType } from '../interfaces/Toast'

export interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)
