import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <p className="text-7xl font-black text-brand-600">404</p>
      <h1 className="text-2xl font-bold text-slate-900">This event may have wandered off.</h1>
      <p className="max-w-md text-slate-500">
        The page you're looking for doesn't exist, or the link may be outdated. Let's get you back to discovering
        what's happening at XLRI.
      </p>
      <Link
        to="/"
        className="mt-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
      >
        Back to Home
      </Link>
    </div>
  )
}
