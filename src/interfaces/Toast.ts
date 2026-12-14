export type ToastType = 'success' | 'error' | 'info'

/** Ekranın köşesinde kısa süre görünen bildirim */
export interface Toast {
  id: string
  type: ToastType
  message: string
}
