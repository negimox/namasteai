export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">NamasteAI</p>
          <h1 className="text-xl font-semibold text-slate-950">Concept Home Designer</h1>
        </div>
        <a
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700"
          href="https://vercel.com"
          target="_blank"
          rel="noreferrer"
        >
          Vercel-ready
        </a>
      </div>
    </header>
  );
}
