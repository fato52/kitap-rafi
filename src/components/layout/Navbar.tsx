import { BookPlus, Library } from 'lucide-react'
import { Link, NavLink } from 'react-router'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav aria-label="Ana menü" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="KitapRafı ana sayfa">
          <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Library className="size-5" aria-hidden />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Kitap<span className="text-indigo-600">Rafı</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={linkClass}>
            Kitaplarım
          </NavLink>
          <NavLink to="/hakkinda" className={linkClass}>
            Hakkında
          </NavLink>
          <NavLink to="/ekle" className="btn btn-primary ml-1 px-2.5 sm:px-4">
            <BookPlus className="size-4" aria-hidden />
            <span className="sr-only sm:not-sr-only">Kitap Ekle</span>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
