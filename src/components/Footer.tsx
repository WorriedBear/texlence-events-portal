import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          Built by <span className="font-semibold text-slate-700">Prometheus</span> — The Technology Committee,
          XLRI Jamshedpur.
        </p>
        <div className="flex items-center gap-4">
          <Link to="/about" className="hover:text-brand-700">
            About
          </Link>
          <a href="mailto:prometheus@xlri.ac.in" className="hover:text-brand-700">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
