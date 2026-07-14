export function About() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold text-slate-900">About TeXLence</h1>
      <p className="mt-4 text-slate-600">
        TeXLence Events Portal is a single, searchable home for every event happening at XLRI Jamshedpur — built by
        the Product Vertical of <span className="font-semibold text-slate-800">Prometheus, the Technology
        Committee, XLRI Jamshedpur</span>.
      </p>

      <div className="mt-8 space-y-6">
        <section>
          <h2 className="text-lg font-semibold text-slate-900">Why we built this</h2>
          <p className="mt-2 text-slate-600">
            Event announcements at XLRI are scattered across WhatsApp groups, Instagram stories, and forwarded
            emails. Students miss events they would have genuinely wanted to attend simply because there was no
            single, structured, searchable place to see everything happening on campus. TeXLence fixes that
            discovery and recall problem — without requiring a login or a backend.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">How it works</h2>
          <p className="mt-2 text-slate-600">
            Browse or search all upcoming events, filter by category, and register in a couple of clicks. Everything
            you register for or bookmark is saved right in your browser, so it's there the next time you open the
            portal — no account needed.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">Get in touch</h2>
          <p className="mt-2 text-slate-600">
            Spot a bug, or want your committee's event listed? Reach out to Prometheus at{' '}
            <a href="mailto:prometheus@xlri.ac.in" className="font-medium text-brand-700 hover:underline">
              prometheus@xlri.ac.in
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
