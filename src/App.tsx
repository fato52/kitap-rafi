import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import { AboutPage } from './pages/AboutPage'
import { AddBookPage } from './pages/AddBookPage'
import { EditBookPage } from './pages/EditBookPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

/** Uygulamanın sayfa (route) tanımları */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="ekle" element={<AddBookPage />} />
        <Route path="duzenle/:id" element={<EditBookPage />} />
        <Route path="hakkinda" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
