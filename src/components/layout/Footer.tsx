const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>© {YEAR} KitapRafı · Veriler yalnızca bu tarayıcıda saklanır.</p>
        <p>Software Persona · Web Geliştirme; JavaScript Projesi</p>
      </div>
    </footer>
  )
}
