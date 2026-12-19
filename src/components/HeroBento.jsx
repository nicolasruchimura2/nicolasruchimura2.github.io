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
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#303d43] bg-[#1a2429] select-none sm:h-24 sm:w-24"
                >
                  <div
                    role="img"
                    aria-label={profile.name || 'Nicolas Uchimura'}
                    style={{ backgroundImage: `url(${profilePhoto})` }}
                    className="h-full w-full bg-cover bg-center pointer-events-none select-none"
                  />
                </div>
                <div>
                  <h1 className="font-display text-2xl font-semibold tracking-tight text-[#edf2f3] sm:text-3xl">
                    {profile.name || 'Nicolas Uchimura'}
                  </h1>
                  <p className="mt-1 text-sm font-medium text-[#aab7bc]">{t.hero.role}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9aa8ad]">
                    <span className="break-all font-mono text-[10px] text-[#a4c2cc] sm:break-normal sm:text-xs">
                      {CONTACT_EMAIL}
                    </span>
                    <span className="hidden text-[#56666c] sm:inline" aria-hidden="true">/</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#83939a]" />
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
                  className="inline-flex items-center gap-2 rounded-md border border-[#35444a] bg-[#171e22] px-3 py-1.5 text-xs font-medium text-[#b5cbd1] transition hover:border-[#53656d] hover:bg-[#1c262b] cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#628b71]" />
                  <span>{t.hero.available}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#83939a] transition-transform ${
                      showOpportunity ? 'rotate-180 text-[#b5cbd1]' : ''
                    }`}
                  />
                </button>

                {showOpportunity && (
                  <div className="absolute top-full left-0 z-30 mt-2 w-64 rounded-lg border border-[#35444a] bg-[#171e22] p-3.5 shadow-lg shadow-black/25">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#e8edef]">
                        {t.hero.opportunityTitle}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#628b71]" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#a2b0b5]">
                      {t.hero.opportunityDetail}
                    </p>
                    <a
                      href="#contact"
                      onClick={() => setShowOpportunity(false)}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#b5cbd1] underline decoration-[#526a73] underline-offset-4 transition hover:text-[#e1ebee]"
                    >
                      {t.hero.opportunityCta}
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            <h2 className="mt-8 max-w-3xl font-display text-[2rem] leading-[1.12] font-semibold tracking-[-0.035em] text-[#edf2f3] sm:text-[2.75rem]">
              {t.hero.headline}
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#aab7bc]">
              {t.hero.bio}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#c6d6da] px-4 py-2.5 text-sm font-semibold text-[#172126] transition hover:bg-[#d5e0e3]"
            >
              {t.hero.ctaProjects}
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={profile.html_url || `https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#35444a] bg-[#171e22] px-4 py-2.5 text-sm font-medium text-[#c8d2d5] transition hover:border-[#53656d] hover:bg-[#1c262b]"
            >
              {t.hero.ctaGithub}
              <ExternalLink className="h-3.5 w-3.5 text-[#84939a]" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-transparent px-3 py-2.5 text-sm font-medium text-[#a8b5ba] transition hover:text-[#d4e0e3] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[#b5cbd1]" />
                  <span className="text-[#b5cbd1]">{t.hero.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#87969c]" />
                  <span>{t.hero.ctaCopyEmail}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="border-t border-[#2b363b] pt-5 sm:pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:border-[#2b363b] lg:pl-8 lg:pt-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-semibold text-[#e8edef]">
              {t.telemetry.title}
            </h3>

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#303d43] bg-[#171e22] px-2.5 py-1 font-mono text-[11px] text-[#aebbc0] transition hover:border-[#46565d] hover:text-[#edf2f3] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3 w-3 text-[#84939a] ${loading ? 'animate-spin text-[#b5cbd1]' : ''}`} />
              {t.telemetry.syncNow}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="border-r border-[#303a3f] pr-2">
              <div className="font-mono text-2xl font-medium text-[#edf2f3]">
                {stats.totalRepos}
              </div>
              <div className="mt-0.5 text-[11px] text-[#92a0a5]">{t.telemetry.repos}</div>
            </div>
            <div className="border-r border-[#303a3f] pr-2">
              <div className="font-mono text-2xl font-medium text-[#edf2f3]">
                {stats.languages.length}
              </div>
              <div className="mt-0.5 text-[11px] text-[#92a0a5]">{t.telemetry.languages}</div>
            </div>
            <div className="min-w-0">
              <div className="truncate font-mono text-base leading-8 font-medium text-[#edf2f3]">
                {formatRelativeTime(stats.latestPush, t.time)}
              </div>
              <div className="mt-0.5 text-[11px] text-[#92a0a5]">{t.telemetry.lastPush}</div>
            </div>
          </div>

          <div className="mt-5 space-y-3 border-t border-[#2b363b] pt-4 text-xs">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[#89979d]">{t.telemetry.educationLabel}</span>
              <span className="text-right font-medium text-[#c5d0d3]">
                {t.telemetry.educationValue}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[#89979d]">{t.telemetry.focusLabel}</span>
              <span className="text-right font-medium text-[#c5d0d3]">
                {t.telemetry.focusValue}
              </span>
            </div>
          </div>

          <p className="mt-4 flex items-center gap-1.5 border-t border-[#2b363b] pt-3 font-mono text-[11px] text-[#89979d]">
            <GitBranch className="h-3 w-3 shrink-0 text-[#83939a]" />
            <span className="truncate">{t.telemetry.autoNote}</span>
          </p>
        </div>

        <div className="border-t border-[#2b363b] pt-5 sm:pt-6 lg:col-span-5">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#e8edef]">{t.domains.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#89979d]">{t.domains.subtitle}</p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-x-4 sm:grid-cols-2">
            {Object.entries(t.domains.items).map(([key, label]) => {
              const Icon = DOMAIN_ICONS[key] || Server;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectCategory(key)}
                  className="group inline-flex items-center justify-between gap-2 border-t border-[#2b363b] py-2.5 text-left text-xs font-medium text-[#b0bdc1] transition hover:text-[#edf2f3] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-[#82939a] transition group-hover:text-[#a4c2cc]" />
                    {label}
                  </span>
                  <ArrowDownRight className="h-3.5 w-3.5 text-[#69787e] transition group-hover:text-[#a4c2cc]" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#2b363b] pt-6 lg:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#e8edef]">
                {t.languagesCard.title}
              </h3>
              <p className="mt-1 text-xs text-[#89979d]">{t.languagesCard.subtitle}</p>
            </div>
            {activeLanguage !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectLanguage('all')}
                className="rounded-md border border-[#303d43] bg-[#171e22] px-2.5 py-1 text-xs font-medium text-[#b2bec2] transition hover:border-[#46565d] cursor-pointer"
              >
                {t.languagesCard.allLanguages} ×
              </button>
            )}
          </div>

          <div className="mt-4 flex h-1.5 w-full overflow-hidden rounded-sm bg-[#293438]">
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
                      ? 'border-[#a4c2cc] text-[#d8e5e8] font-medium'
                      : 'border-[#2b363b] text-[#aebbc0] hover:border-[#53656d] hover:text-[#edf2f3]'
                  }`}
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: LANGUAGE_COLORS[langItem.name] || '#a1a1aa' }}
                  />
                  <span>{langItem.name}</span>
                  <span
                    className={`shrink-0 font-mono text-[11px] ${
                      isSelected ? 'text-[#b5cbd1]' : 'text-[#89979d]'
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
