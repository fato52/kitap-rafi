import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

/** Tüm sayfalarda ortak olan üst menü ve alt bilgi alanı */
export function Layout() {
  const { pathname } = useLocation()

  // Sayfa değişince en üste kaydır
  useEffect(() => {
    window.scrollTo?.({ top: 0 })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
