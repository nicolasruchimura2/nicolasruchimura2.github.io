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
    <header className="sticky top-0 z-40 border-b border-[#283338] bg-[#101518]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-4 py-3">
          <a
            href="#overview"
            className="group flex min-w-0 items-center gap-2.5 whitespace-nowrap text-sm tracking-tight text-[#e8edef]"
          >
            <span
              role="img"
              aria-label="Nicolas Uchimura GitHub"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              style={{
                backgroundImage: `url(${profile?.avatar_url || `https://github.com/${GITHUB_USERNAME}.png`})`,
              }}
              className="h-8 w-8 shrink-0 rounded-lg border border-[#303d43] bg-[#1a2429] bg-cover bg-center select-none"
            />
            <span className="font-display text-[15px] font-semibold text-[#e8edef]">
              nicolasruch<span className="font-mono font-medium text-[#91a1a8]">.devx</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-[#a2afb4] transition hover:bg-[#1a2327] hover:text-[#edf2f3]"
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
              className="flex items-center gap-2 whitespace-nowrap rounded-md border border-[#303d43] bg-[#171e22] px-2.5 py-1.5 text-xs font-medium text-[#b2bec2] transition hover:border-[#46565d] hover:text-[#edf2f3] disabled:opacity-60 cursor-pointer"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
              <span className="hidden font-mono text-[11px] sm:inline">{statusLabel}</span>
              <RefreshCw className={`h-3 w-3 text-[#84939a] ${loading ? 'animate-spin text-[#a4c2cc]' : ''}`} />
            </button>

            <div
              role="group"
              aria-label="Language switch"
              className="flex items-center rounded-md border border-[#303d43] bg-[#171e22] p-0.5 text-[11px] font-semibold"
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
                        ? 'bg-[#c6d6da] text-[#172126]'
                        : 'text-[#9eacb1] hover:text-[#e8edef]'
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
          className="flex gap-5 overflow-x-auto border-t border-[#283338] py-2.5 lg:hidden"
          aria-label="Primary"
        >
          {navItems.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="shrink-0 whitespace-nowrap text-xs font-medium text-[#a2afb4] transition hover:text-[#edf2f3]"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
