import { RefreshCw } from 'lucide-react';
import { GITHUB_USERNAME } from '../data/projectMetadata';

export function Navbar({ profile, lang, setLang, t, source, loading, onRefresh }) {
  const statusLabel = loading
    ? t.nav.syncing
    : source === 'live'
      ? t.nav.liveSync
      : source === 'cached'
        ? t.nav.cached
        : t.nav.fallback;

  const statusDot = loading
    ? 'bg-amber-400 animate-pulse'
    : source === 'fallback'
      ? 'bg-zinc-400'
      : 'bg-emerald-500';

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0a0a0c]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#overview"
          className="group flex items-center gap-2.5 whitespace-nowrap text-sm tracking-tight text-zinc-100"
        >
          <span
            role="img"
            aria-label="Nicolas Uchimura GitHub"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            style={{
              backgroundImage: `url(${profile?.avatar_url || `https://github.com/${GITHUB_USERNAME}.png`})`,
            }}
            className="h-7 w-7 shrink-0 rounded-full bg-cover bg-center ring-1 ring-white/20 select-none transition group-hover:ring-white/40"
          />
          <span className="font-display text-[15px] font-semibold text-zinc-100">
            nicolasruch<span className="font-mono text-zinc-400 font-medium">.devx</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {[
            ['#overview', t.nav.overview],
            ['#featured', t.nav.featured],
            ['#projects', t.nav.projects],
            ['#stack', t.nav.stack],
            ['#contact', t.nav.contact],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-sm text-zinc-400 transition hover:bg-white/[0.05] hover:text-zinc-100"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            title={t.nav.refreshTooltip}
            className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.08] bg-zinc-900/90 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white disabled:opacity-60 cursor-pointer"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
            <span className="hidden font-mono text-[11px] sm:inline">{statusLabel}</span>
            <RefreshCw className={`h-3 w-3 text-zinc-400 ${loading ? 'animate-spin text-zinc-200' : ''}`} />
          </button>

          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center rounded-lg border border-white/[0.08] bg-zinc-900/90 p-0.5 text-[11px] font-semibold"
          >
            {['pt', 'en'].map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-md px-2.5 py-1 uppercase transition cursor-pointer ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
