import { useEffect, useRef, useState } from 'react';
import { Menu, RefreshCw, X } from 'lucide-react';
import { GITHUB_USERNAME } from '../data/projectMetadata';

export function Navbar({ profile, lang, setLang, t, source, loading, onRefresh }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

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
      ? 'bg-fg-3'
      : 'bg-positive';

  const links = [
    ['#overview', t.nav.overview],
    ['#featured', t.nav.featured],
    ['#projects', t.nav.projects],
    ['#stack', t.nav.stack],
    ['#contact', t.nav.contact],
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="group flex items-center gap-2 rounded-md whitespace-nowrap text-fg"
        >
          <span
            role="img"
            aria-label="Nicolas Uchimura GitHub"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            style={{
              backgroundImage: `url(${profile?.avatar_url || `https://github.com/${GITHUB_USERNAME}.png`})`,
            }}
            className="h-7 w-7 shrink-0 rounded-full bg-cover bg-center ring-1 ring-line-strong select-none"
          />
          <span className="text-[15px] font-medium">
            nicolasruch<span className="text-fg-3">.devx</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-md px-3 py-1.5 text-sm whitespace-nowrap text-fg-2 transition-colors hover:bg-raised hover:text-fg"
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
            aria-label={t.nav.refreshTooltip}
            className="flex h-8 cursor-pointer items-center gap-2 rounded-md border border-line px-2 text-fg-2 transition-colors hover:border-line-strong hover:text-fg disabled:opacity-60"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
            <span className="hidden font-mono text-xs sm:inline">{statusLabel}</span>
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} strokeWidth={1.5} />
          </button>

          <div
            role="group"
            aria-label="Language switch"
            className="flex h-8 items-center rounded-md border border-line p-0.5 font-mono text-xs"
          >
            {['pt', 'en'].map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={active}
                  className={`h-full cursor-pointer rounded px-2 transition-colors ${
                    active ? 'bg-raised text-fg' : 'text-fg-3 hover:text-fg'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <div className="relative md:hidden" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={t.nav.menu}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-line text-fg-2 transition-colors hover:text-fg"
            >
              {menuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>

            {menuOpen && (
              <nav
                aria-label="Mobile"
                className="animate-pop absolute top-full right-0 mt-2 flex w-48 flex-col rounded-xl border border-line bg-card p-1 shadow-xl shadow-black/40"
              >
                {links.map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="flex h-9 items-center rounded-lg px-3 text-sm text-fg-2 transition-colors hover:bg-raised hover:text-fg"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
