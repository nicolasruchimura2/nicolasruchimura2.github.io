import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  Cpu,
  Globe,
  MapPin,
  RefreshCw,
  Server,
  TrendingUp,
  X,
} from 'lucide-react';
import profilePhoto from '../assets/profile-photo.jpg';
import { CONTACT_EMAIL, GITHUB_USERNAME, LANGUAGE_COLORS, formatRepoTitle } from '../data/projectMetadata';
import { formatRelativeTime } from '../utils/formatters';

const DOMAIN_ICONS = {
  systems: Server,
  ai: BrainCircuit,
  quant: TrendingUp,
  web: Globe,
  lowlevel: Cpu,
};

const ICON = { className: 'h-4 w-4', strokeWidth: 1.5 };

export function HeroBento({
  profile,
  repos,
  stats,
  lang,
  t,
  loading,
  onRefresh,
  onSelectCategory,
  onSelectLanguage,
  activeLanguage,
  onOpenRepo,
}) {
  const [showOpportunity, setShowOpportunity] = useState(false);
  const opportunityRef = useRef(null);

  useEffect(() => {
    if (!showOpportunity) return undefined;
    const handleClickOutside = (e) => {
      if (opportunityRef.current && !opportunityRef.current.contains(e.target)) {
        setShowOpportunity(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowOpportunity(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showOpportunity]);

  const recentRepos = repos.filter((r) => !r.isMeta).slice(0, 5);

  return (
    <section
      id="overview"
      className="mx-auto flex max-w-6xl items-center px-4 pt-12 pb-16 sm:px-6 lg:min-h-[calc(100svh-56px)] lg:px-8 lg:py-16"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] lg:gap-16">
        {/* Text column */}
        <div className="animate-fade-up">
          <div className="flex items-center gap-4">
            <div
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-card ring-1 ring-line-strong select-none"
            >
              <div
                role="img"
                aria-label={profile.name || 'Nicolas Uchimura'}
                style={{ backgroundImage: `url(${profilePhoto})` }}
                className="pointer-events-none h-full w-full bg-cover bg-center select-none"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-medium text-fg">{profile.name || 'Nicolas Uchimura'}</h1>
              <p className="mt-1 text-sm text-fg-2">{t.hero.role}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="rounded font-mono text-xs break-all transition-colors hover:text-fg sm:break-normal"
                >
                  {CONTACT_EMAIL}
                </a>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {profile.location || t.hero.location}
                </span>
              </p>
            </div>
          </div>

          <div className="relative mt-10" ref={opportunityRef}>
            <button
              type="button"
              onClick={() => setShowOpportunity((prev) => !prev)}
              aria-expanded={showOpportunity}
              className="-ml-2 inline-flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-sm text-fg-2 transition-colors hover:bg-raised hover:text-fg"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-positive" />
              {t.hero.available}
              <ChevronDown
                className={`h-3.5 w-3.5 text-fg-3 transition-transform ${showOpportunity ? 'rotate-180' : ''}`}
                strokeWidth={1.5}
              />
            </button>

            {showOpportunity && (
              <div className="animate-pop absolute top-full left-0 z-30 mt-2 w-72 rounded-xl border border-line-strong bg-card p-4 shadow-xl shadow-black/40">
                <p className="text-sm font-medium text-fg">{t.hero.opportunityTitle}</p>
                <p className="mt-1 text-sm text-fg-2">{t.hero.opportunityDetail}</p>
                <a
                  href="#contact"
                  onClick={() => setShowOpportunity(false)}
                  className="mt-3 inline-flex items-center gap-1 rounded text-sm text-accent transition-colors hover:text-fg"
                >
                  {t.hero.opportunityCta}
                  <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            )}
          </div>

          <h2 className="mt-4 max-w-[17em] text-[34px] leading-[1.1] font-medium tracking-[-0.02em] text-fg sm:text-[44px] sm:leading-[1.08]">
            {t.hero.headline}
          </h2>

          <p className="mt-6 max-w-[36rem] text-base leading-7 text-fg-2 sm:text-lg sm:leading-[30px]">
            {t.hero.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-fg px-5 text-sm font-medium text-page shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-[background-color,transform] hover:bg-white active:scale-[0.98]"
            >
              {t.hero.ctaProjects}
              <ArrowDownRight {...ICON} />
            </a>
            <a
              href={profile.html_url || `https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-raised px-5 text-sm font-medium text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[border-color,transform] hover:border-line-strong active:scale-[0.98]"
            >
              {t.hero.ctaGithub}
              <ArrowUpRight className="h-4 w-4 text-fg-3" strokeWidth={1.5} />
            </a>
          </div>

          <div className="mt-12 border-t border-line pt-6">
            <p className="text-sm text-fg-3">{t.domains.title}</p>
            <div className="mt-3 -ml-2 flex flex-wrap gap-1">
              {Object.entries(t.domains.items).map(([key, label]) => {
                const Icon = DOMAIN_ICONS[key] || Server;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectCategory(key)}
                    title={t.domains.subtitle}
                    className="group inline-flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-sm text-fg-2 transition-colors hover:bg-raised hover:text-fg"
                  >
                    <Icon className="h-4 w-4 text-fg-3 transition-colors group-hover:text-fg-2" strokeWidth={1.5} />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Activity panel: the moment */}
        <div
          className="animate-fade-up rounded-2xl border border-line bg-card"
          style={{ animationDelay: '60ms' }}
        >
          <div className="flex items-center justify-between gap-3 px-5 pt-5">
            <div className="min-w-0">
              <h3 className="text-sm font-medium text-fg">{t.telemetry.title}</h3>
              <p className="mt-1 truncate font-mono text-xs text-fg-3">{t.telemetry.autoNote}</p>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-md border border-line px-3 text-xs text-fg-2 transition-colors hover:border-line-strong hover:text-fg disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} strokeWidth={1.5} />
              {t.telemetry.syncNow}
            </button>
          </div>

          <dl className="mx-5 mt-5 grid grid-cols-3 border-y border-line">
            {[
              [stats.totalRepos, t.telemetry.repos],
              [stats.languages.length, t.telemetry.languages],
              [formatRelativeTime(stats.latestPush, t.time), t.telemetry.lastPush],
            ].map(([value, label], i) => (
              <div key={label} className={`py-4 ${i > 0 ? 'border-l border-line pl-4' : ''}`}>
                <dt className="sr-only">{label}</dt>
                <dd className="tabular truncate text-2xl leading-8 font-medium text-fg sm:text-[28px]">
                  {value}
                </dd>
                <dd className="mt-1 truncate text-xs text-fg-3">{label}</dd>
              </div>
            ))}
          </dl>

          <div className="px-5 pt-5">
            <p className="text-xs text-fg-3">{t.telemetry.recent}</p>
            <ol className="mt-2">
              {recentRepos.map((repo, i) => (
                <li key={repo.id || repo.name} className="commit-row">
                  <button
                    type="button"
                    onClick={() => onOpenRepo(repo)}
                    className="group flex h-10 w-full cursor-pointer items-center gap-3 rounded-md text-left"
                  >
                    <span className="relative z-10 flex w-4 shrink-0 justify-center">
                      <span
                        className={`h-2 w-2 rounded-full border ${
                          i === 0 ? 'border-accent bg-accent' : 'border-fg-3 bg-card'
                        }`}
                      />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm text-fg-2 transition-colors group-hover:text-fg">
                      {formatRepoTitle(repo.name, lang)}
                    </span>
                    {repo.language && (
                      <span className="hidden shrink-0 items-center gap-1.5 font-mono text-xs text-fg-3 sm:inline-flex">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#a3a9b8' }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="tabular w-20 shrink-0 text-right font-mono text-xs text-fg-3">
                      {formatRelativeTime(repo.pushed_at, t.time)}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-4 border-t border-line px-5 py-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-fg-3">{t.languagesCard.subtitle}</p>
              {activeLanguage !== 'all' && (
                <button
                  type="button"
                  onClick={() => onSelectLanguage('all')}
                  className="inline-flex cursor-pointer items-center gap-1 rounded text-xs text-accent transition-colors hover:text-fg"
                >
                  {t.languagesCard.allLanguages}
                  <X className="h-3 w-3" strokeWidth={1.5} />
                </button>
              )}
            </div>

            <div className="mt-3 flex h-2 w-full gap-0.5 overflow-hidden rounded-sm">
              {stats.languages.map((langItem) => (
                <button
                  key={langItem.name}
                  type="button"
                  title={`${langItem.name}: ${langItem.count} (${langItem.percent}%)`}
                  aria-label={`${langItem.name} ${langItem.percent}%`}
                  onClick={() => onSelectLanguage(langItem.name)}
                  style={{
                    width: `${Math.max(langItem.percent, 3)}%`,
                    backgroundColor: LANGUAGE_COLORS[langItem.name] || '#a3a9b8',
                  }}
                  className={`h-full cursor-pointer transition-opacity hover:opacity-80 ${
                    activeLanguage !== 'all' && activeLanguage !== langItem.name ? 'opacity-30' : ''
                  }`}
                />
              ))}
            </div>

            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
              {stats.languages.map((langItem) => {
                const isSelected = activeLanguage === langItem.name;
                return (
                  <li key={langItem.name}>
                    <button
                      type="button"
                      onClick={() => onSelectLanguage(isSelected ? 'all' : langItem.name)}
                      aria-pressed={isSelected}
                      className={`flex h-7 w-full cursor-pointer items-center gap-2 rounded text-left text-xs transition-colors ${
                        isSelected ? 'text-accent' : 'text-fg-2 hover:text-fg'
                      }`}
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: LANGUAGE_COLORS[langItem.name] || '#a3a9b8' }}
                      />
                      <span className="truncate">{langItem.name}</span>
                      <span className="tabular ml-auto font-mono text-fg-3">{langItem.percent}%</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
