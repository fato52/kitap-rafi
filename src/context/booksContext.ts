import { createContext } from 'react'
import type { BooksContextValue } from '../interfaces/BooksState'

export const BooksContext = createContext<BooksContextValue | null>(null)
