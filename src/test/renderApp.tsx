import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from '../App'
import { BooksProvider } from '../context/BooksProvider'
import { ToastProvider } from '../context/ToastProvider'

/** Uygulamayı test ortamında, istenen adresten başlatır */
export function renderApp(initialPath = '/') {
  const user = userEvent.setup()
  const utils = render(
    <MemoryRouter initialEntries={[initialPath]}>
      <ToastProvider>
        <BooksProvider>
          <App />
        </BooksProvider>
      </ToastProvider>
    </MemoryRouter>,
  )
  return { user, ...utils }
}
