import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  BrainCircuit,
  Check,
  ChevronDown,
  Copy,
  Cpu,
  ExternalLink,
  GitBranch,
  Globe,
  MapPin,
  RefreshCw,
  Server,
  TrendingUp,
} from 'lucide-react';
import profilePhoto from '../assets/profile-photo.jpg';
import { CONTACT_EMAIL, GITHUB_USERNAME, LANGUAGE_COLORS } from '../data/projectMetadata';
import { formatRelativeTime } from '../utils/formatters';

const DOMAIN_ICONS = {
  systems: Server,
  ai: BrainCircuit,
  quant: TrendingUp,
  web: Globe,
  lowlevel: Cpu,
};

export function HeroBento({
  profile,
  stats,
  t,
  loading,
  onRefresh,
  onSelectCategory,
  onSelectLanguage,
  activeLanguage,
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <section id="overview" className="mx-auto max-w-7xl px-5 pt-10 pb-8 sm:px-8 sm:pt-14">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7 lg:row-span-2">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4 sm:gap-5">
                <div
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#dce2e3] bg-[#e8edeb] select-none sm:h-24 sm:w-24"
                >
                  <div
                    role="img"
                    aria-label={profile.name || 'Nicolas Uchimura'}
                    style={{ backgroundImage: `url(${profilePhoto})` }}
                    className="h-full w-full bg-cover bg-center pointer-events-none select-none"
                  />
                </div>
                <div>
                  <h1 className="font-display text-2xl font-semibold tracking-tight text-[#18232d] sm:text-3xl">
                    {profile.name || 'Nicolas Uchimura'}
                  </h1>
                  <p className="mt-1 text-sm font-medium text-[#53616b]">{t.hero.role}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#687780]">
                    <span className="break-all font-mono text-[10px] text-[#315f78] sm:break-normal sm:text-xs">
                      {CONTACT_EMAIL}
                    </span>
                    <span className="hidden text-[#a2afb3] sm:inline" aria-hidden="true">/</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#84939a]" />
                      {profile.location || t.hero.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative" ref={opportunityRef}>
                <button
                  type="button"
                  onClick={() => setShowOpportunity((prev) => !prev)}
                  aria-expanded={showOpportunity}
                  className="inline-flex items-center gap-2 rounded-md border border-[#d5dfe1] bg-white px-3 py-1.5 text-xs font-medium text-[#315f78] transition hover:border-[#aebfc5] hover:bg-[#f9fbfa] cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#628b71]" />
                  <span>{t.hero.available}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#84939a] transition-transform ${
                      showOpportunity ? 'rotate-180 text-[#315f78]' : ''
                    }`}
                  />
                </button>

                {showOpportunity && (
                  <div className="absolute top-full left-0 z-30 mt-2 w-64 rounded-lg border border-[#dce2e3] bg-white p-3.5 shadow-lg shadow-[#24323b]/10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#18232d]">
                        {t.hero.opportunityTitle}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#628b71]" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#62717b]">
                      {t.hero.opportunityDetail}
                    </p>
                    <a
                      href="#contact"
                      onClick={() => setShowOpportunity(false)}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#315f78] underline decoration-[#9db4bf] underline-offset-4 transition hover:text-[#183c52]"
                    >
                      {t.hero.opportunityCta}
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            <h2 className="mt-8 max-w-3xl font-display text-[2rem] leading-[1.12] font-semibold tracking-[-0.035em] text-[#18232d] sm:text-[2.75rem]">
              {t.hero.headline}
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#596872]">
              {t.hero.bio}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#1d3c50] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#274d63]"
            >
              {t.hero.ctaProjects}
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={profile.html_url || `https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#d3dcde] bg-white px-4 py-2.5 text-sm font-medium text-[#34444f] transition hover:border-[#aebfc5] hover:bg-[#f9fbfa]"
            >
              {t.hero.ctaGithub}
              <ExternalLink className="h-3.5 w-3.5 text-[#87949b]" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-transparent px-3 py-2.5 text-sm font-medium text-[#53616b] transition hover:text-[#1d3c50] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[#315f78]" />
                  <span className="text-[#315f78]">{t.hero.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#7b8990]" />
                  <span>{t.hero.ctaCopyEmail}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="border-t border-[#dce2e3] pt-5 sm:pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-semibold text-[#18232d]">
              {t.telemetry.title}
            </h3>

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#dce2e3] bg-[#f7f9f8] px-2.5 py-1 font-mono text-[11px] text-[#53616b] transition hover:border-[#b8c7cc] hover:text-[#18232d] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3 w-3 text-[#87949b] ${loading ? 'animate-spin text-[#315f78]' : ''}`} />
              {t.telemetry.syncNow}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="border-r border-[#e1e6e6] pr-2">
              <div className="font-mono text-2xl font-medium text-[#18232d]">
                {stats.totalRepos}
              </div>
              <div className="mt-0.5 text-[11px] text-[#6b7880]">{t.telemetry.repos}</div>
            </div>
            <div className="border-r border-[#e1e6e6] pr-2">
              <div className="font-mono text-2xl font-medium text-[#18232d]">
                {stats.languages.length}
              </div>
              <div className="mt-0.5 text-[11px] text-[#6b7880]">{t.telemetry.languages}</div>
            </div>
            <div className="min-w-0">
              <div className="truncate font-mono text-base leading-8 font-medium text-[#18232d]">
                {formatRelativeTime(stats.latestPush, t.time)}
              </div>
              <div className="mt-0.5 text-[11px] text-[#6b7880]">{t.telemetry.lastPush}</div>
            </div>
          </div>

          <div className="mt-5 space-y-3 border-t border-[#e5e9e9] pt-4 text-xs">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[#78858c]">{t.telemetry.educationLabel}</span>
              <span className="text-right font-medium text-[#34444f]">
                {t.telemetry.educationValue}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[#78858c]">{t.telemetry.focusLabel}</span>
              <span className="text-right font-medium text-[#34444f]">
                {t.telemetry.focusValue}
              </span>
            </div>
          </div>

          <p className="mt-4 flex items-center gap-1.5 border-t border-[#e5e9e9] pt-3 font-mono text-[11px] text-[#78858c]">
            <GitBranch className="h-3 w-3 shrink-0 text-[#84939a]" />
            <span className="truncate">{t.telemetry.autoNote}</span>
          </p>
        </div>

        <div className="border-t border-[#dce2e3] pt-5 sm:pt-6 lg:col-span-5">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#18232d]">{t.domains.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#78858c]">{t.domains.subtitle}</p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-x-4 sm:grid-cols-2">
            {Object.entries(t.domains.items).map(([key, label]) => {
              const Icon = DOMAIN_ICONS[key] || Server;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectCategory(key)}
                  className="group inline-flex items-center justify-between gap-2 border-t border-[#e3e8e8] py-2.5 text-left text-xs font-medium text-[#4c5a64] transition hover:text-[#1d3c50] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-[#82929a] transition group-hover:text-[#315f78]" />
                    {label}
                  </span>
                  <ArrowDownRight className="h-3.5 w-3.5 text-[#a4afb3] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#315f78]" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#dce2e3] pt-6 lg:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#18232d]">
                {t.languagesCard.title}
              </h3>
              <p className="mt-1 text-xs text-[#78858c]">{t.languagesCard.subtitle}</p>
            </div>
            {activeLanguage !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectLanguage('all')}
                className="rounded-md border border-[#d6dfe1] bg-white px-2.5 py-1 text-xs font-medium text-[#53616b] transition hover:border-[#b8c7cc] cursor-pointer"
              >
                {t.languagesCard.allLanguages} ×
              </button>
            )}
          </div>

          <div className="mt-4 flex h-2 w-full overflow-hidden rounded-sm bg-[#e4e9e8]">
            {stats.languages.map((langItem) => (
              <button
                key={langItem.name}
                type="button"
                title={`${langItem.name}: ${langItem.count} (${langItem.percent}%)`}
                onClick={() => onSelectLanguage(langItem.name)}
                style={{
                  width: `${Math.max(langItem.percent, 3)}%`,
                  backgroundColor: LANGUAGE_COLORS[langItem.name] || '#a1a1aa',
                }}
                aria-label={`${langItem.name}: ${langItem.count} (${langItem.percent}%)`}
                className="h-full transition-opacity hover:opacity-80 cursor-pointer"
              />
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-x-5 sm:grid-cols-3 lg:grid-cols-7">
            {stats.languages.map((langItem) => {
              const isSelected = activeLanguage === langItem.name;
              return (
                <button
                  key={langItem.name}
                  type="button"
                  onClick={() => onSelectLanguage(isSelected ? 'all' : langItem.name)}
                  className={`inline-flex min-w-0 items-center justify-between gap-2 border-t py-2 text-left text-xs transition cursor-pointer ${
                    isSelected
                      ? 'border-[#315f78] text-[#1d3c50] font-medium'
                      : 'border-[#e3e8e8] text-[#53616b] hover:border-[#b8c7cc] hover:text-[#18232d]'
                  }`}
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: LANGUAGE_COLORS[langItem.name] || '#a1a1aa' }}
                  />
                  <span>{langItem.name}</span>
                  <span
                    className={`shrink-0 font-mono text-[11px] ${
                      isSelected ? 'text-[#315f78]' : 'text-[#87949b]'
                    }`}
                  >
                    {langItem.count} · {langItem.percent}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
