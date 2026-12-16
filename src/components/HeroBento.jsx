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
import { BentoCard } from './BentoCard';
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
    <section id="overview" className="mx-auto max-w-6xl px-4 pt-10 pb-6 sm:px-6 sm:pt-12">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <BentoCard className="animate-fade-up !overflow-visible flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:row-span-2">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4 sm:gap-5">
                <div
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-white/15 select-none sm:h-24 sm:w-24"
                >
                  <div
                    role="img"
                    aria-label={profile.name || 'Nicolas Uchimura'}
                    style={{ backgroundImage: `url(${profilePhoto})` }}
                    className="h-full w-full bg-cover bg-center pointer-events-none select-none"
                  />
                </div>
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {profile.name || 'Nicolas Uchimura'}
                  </h1>
                  <p className="mt-0.5 text-sm font-medium text-zinc-300">{t.hero.role}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                    <span className="font-mono text-zinc-300">@{GITHUB_USERNAME}</span>
                    <span className="inline-flex items-center gap-1 text-zinc-500">
                      <MapPin className="h-3.5 w-3.5" />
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{t.hero.available}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-zinc-400 transition-transform ${
                      showOpportunity ? 'rotate-180 text-zinc-200' : ''
                    }`}
                  />
                </button>

                {showOpportunity && (
                  <div className="animate-fade-up absolute top-full left-0 z-30 mt-2 w-64 rounded-xl border border-white/15 bg-[#16161a] p-3.5 shadow-2xl">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-white">
                        {t.hero.opportunityTitle}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {t.hero.opportunityDetail}
                    </p>
                    <a
                      href="#contact"
                      onClick={() => setShowOpportunity(false)}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-zinc-200 underline decoration-white/30 underline-offset-4 transition hover:text-white"
                    >
                      {t.hero.opportunityCta}
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            <h2 className="mt-7 font-display text-2xl leading-[1.2] font-semibold tracking-tight text-zinc-100 sm:text-[32px]">
              {t.hero.headline}
            </h2>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
              {t.hero.bio}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-white"
            >
              {t.hero.ctaProjects}
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={profile.html_url || `https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
            >
              {t.hero.ctaGithub}
              <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-white/25 hover:text-white cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-zinc-100" />
                  <span className="text-zinc-100">{t.hero.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{t.hero.ctaCopyEmail}</span>
                </>
              )}
            </button>
          </div>
        </BentoCard>

        <BentoCard className="animate-fade-up flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-semibold text-zinc-100">
              {t.telemetry.title}
            </h3>

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition hover:border-white/20 hover:text-white disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin text-zinc-100' : ''}`} />
              {t.telemetry.syncNow}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-white/[0.06] bg-black/35 p-3">
              <div className="font-mono text-2xl font-semibold text-zinc-100">
                {stats.totalRepos}
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-400">{t.telemetry.repos}</div>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-black/35 p-3">
              <div className="font-mono text-2xl font-semibold text-zinc-100">
                {stats.languages.length}
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-400">{t.telemetry.languages}</div>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-black/35 p-3">
              <div className="truncate font-mono text-lg leading-8 font-semibold text-zinc-100">
                {formatRelativeTime(stats.latestPush, t.time)}
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-400">{t.telemetry.lastPush}</div>
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-3.5 text-xs">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-zinc-500">{t.telemetry.educationLabel}</span>
              <span className="text-right font-medium text-zinc-200">
                {t.telemetry.educationValue}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-zinc-500">{t.telemetry.focusLabel}</span>
              <span className="text-right font-medium text-zinc-200">
                {t.telemetry.focusValue}
              </span>
            </div>
          </div>

          <p className="mt-3.5 flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
            <GitBranch className="h-3 w-3 shrink-0" />
            <span className="truncate">{t.telemetry.autoNote}</span>
          </p>
        </BentoCard>

        <BentoCard className="animate-fade-up flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
          <div>
            <h3 className="font-display text-sm font-semibold text-zinc-100">{t.domains.title}</h3>
            <p className="mt-0.5 text-xs text-zinc-500">{t.domains.subtitle}</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {Object.entries(t.domains.items).map(([key, label]) => {
              const Icon = DOMAIN_ICONS[key] || Server;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectCategory(key)}
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white cursor-pointer"
                >
                  <Icon className="h-3.5 w-3.5 text-zinc-500 transition group-hover:text-zinc-200" />
                  {label}
                </button>
              );
            })}
          </div>
        </BentoCard>

        <BentoCard className="animate-fade-up p-5 sm:p-6 lg:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-zinc-100">
                {t.languagesCard.title}
              </h3>
              <p className="mt-0.5 text-xs text-zinc-500">{t.languagesCard.subtitle}</p>
            </div>
            {activeLanguage !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectLanguage('all')}
                className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:bg-white/[0.12] cursor-pointer"
              >
                {t.languagesCard.allLanguages} ×
              </button>
            )}
          </div>

          <div className="mt-4 flex h-2 w-full overflow-hidden rounded-full bg-zinc-800/90">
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
                className="h-full transition-opacity hover:opacity-80 cursor-pointer"
              />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {stats.languages.map((langItem) => {
              const isSelected = activeLanguage === langItem.name;
              return (
                <button
                  key={langItem.name}
                  type="button"
                  onClick={() => onSelectLanguage(isSelected ? 'all' : langItem.name)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 text-xs transition cursor-pointer ${
                    isSelected
                      ? 'border-zinc-200 bg-zinc-100 text-zinc-950 font-medium'
                      : 'border-white/[0.08] bg-white/[0.02] text-zinc-300 hover:border-white/20 hover:bg-white/[0.05]'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: LANGUAGE_COLORS[langItem.name] || '#a1a1aa' }}
                  />
                  <span>{langItem.name}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? 'text-zinc-700' : 'text-zinc-500'
                    }`}
                  >
                    {langItem.count} · {langItem.percent}%
                  </span>
                </button>
              );
            })}
          </div>
        </BentoCard>
      </div>
    </section>
  );
}
