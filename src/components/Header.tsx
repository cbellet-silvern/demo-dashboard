export function Header() {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15">
          <svg viewBox="0 0 32 32" className="h-6 w-6">
            <path
              d="M6 22l5-12 4 8 3-5 5 9"
              fill="none"
              stroke="#5b8cff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">Silvern Capital</h1>
          <p className="text-xs text-muted">Engagement &amp; Revenue Dashboard</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-edge bg-panel2/60 px-3 py-1.5 text-xs text-muted sm:flex">
          <span className="h-2 w-2 rounded-full bg-accent2" />
          Live · synced 2m ago
        </div>
        <div className="rounded-lg border border-edge bg-panel2/60 px-3 py-1.5 text-xs font-medium text-silver">
          FY26 · Q2
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
          CB
        </div>
      </div>
    </header>
  )
}
