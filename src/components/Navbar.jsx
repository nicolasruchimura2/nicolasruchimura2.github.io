import { RefreshCw } from 'lucide-react';
import { GITHUB_USERNAME } from '../data/projectMetadata';

export function Navbar({ profile, lang, setLang, t, source, loading, onRefresh }) {
  const navItems = [
    ['#overview', t.nav.overview],
    ['#featured', t.nav.featured],
    ['#projects', t.nav.projects],
    ['#stack', t.nav.stack],
    ['#contact', t.nav.contact],
  ];

  const statusLabel = loading
    ? t.nav.syncing
    : source === 'live'
      ? t.nav.liveSync
      : source === 'cached'
        ? t.nav.cached
        : t.nav.fallback;

  const statusDot = loading
    ? 'bg-[#b47d43] animate-pulse'
    : source === 'fallback'
      ? 'bg-[#87949b]'
      : 'bg-[#628b71]';

  return (
    <header className="sticky top-0 z-40 border-b border-[#dce2e3] bg-[#f4f5f2]/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-4 py-3">
          <a
            href="#overview"
            className="group flex min-w-0 items-center gap-2.5 whitespace-nowrap text-sm tracking-tight text-[#18232d]"
          >
            <span
              role="img"
              aria-label="Nicolas Uchimura GitHub"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              style={{
                backgroundImage: `url(${profile?.avatar_url || `https://github.com/${GITHUB_USERNAME}.png`})`,
              }}
              className="h-8 w-8 shrink-0 rounded-lg border border-[#d2dcde] bg-cover bg-center select-none"
            />
            <span className="font-display text-[15px] font-semibold text-[#18232d]">
              nicolasruch<span className="font-mono font-medium text-[#71808a]">.devx</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-[#5b6872] transition hover:bg-white hover:text-[#18232d]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              title={t.nav.refreshTooltip}
              className="flex items-center gap-2 whitespace-nowrap rounded-md border border-[#dce2e3] bg-white px-2.5 py-1.5 text-xs font-medium text-[#53616b] transition hover:border-[#b8c7cc] hover:text-[#18232d] disabled:opacity-60 cursor-pointer"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
              <span className="hidden font-mono text-[11px] sm:inline">{statusLabel}</span>
              <RefreshCw className={`h-3 w-3 text-[#87949b] ${loading ? 'animate-spin text-[#315f78]' : ''}`} />
            </button>

            <div
              role="group"
              aria-label="Language switch"
              className="flex items-center rounded-md border border-[#dce2e3] bg-white p-0.5 text-[11px] font-semibold"
            >
              {['pt', 'en'].map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`rounded px-2.5 py-1 uppercase transition cursor-pointer ${
                      active
                        ? 'bg-[#1d3c50] text-white'
                        : 'text-[#6b7880] hover:text-[#18232d]'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <nav
          className="flex gap-5 overflow-x-auto border-t border-[#e2e7e7] py-2.5 lg:hidden"
          aria-label="Primary"
        >
          {navItems.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="shrink-0 whitespace-nowrap text-xs font-medium text-[#5b6872] transition hover:text-[#18232d]"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
