import { useMemo } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  FolderGit2,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { BentoCard } from './BentoCard';
import {
  CURATED_REPO_META,
  formatRepoTitle,
  getRepoDescription,
  LANGUAGE_COLORS,
} from '../data/projectMetadata';
import { formatRelativeTime, formatRepoSize } from '../utils/formatters';

const CATEGORIES = ['all', 'systems', 'ai', 'quant', 'web', 'lowlevel'];

export function ProjectsExplorer({
  repos,
  languages,
  lang,
  t,
  search,
  setSearch,
  category,
  setCategory,
  selectedLanguage,
  setSelectedLanguage,
  sortBy,
  setSortBy,
  showMeta,
  setShowMeta,
  onOpenRepo,
}) {
  const baseRepos = useMemo(
    () => (showMeta ? repos : repos.filter((r) => !r.isMeta)),
    [repos, showMeta]
  );

  const categoryCounts = useMemo(() => {
    const counts = { all: baseRepos.length };
    for (const r of baseRepos) {
      counts[r.category] = (counts[r.category] || 0) + 1;
    }
    return counts;
  }, [baseRepos]);

  const filteredRepos = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = baseRepos.filter((repo) => {
      if (category !== 'all' && repo.category !== category) return false;
      if (selectedLanguage !== 'all' && repo.language !== selectedLanguage) return false;

      if (q) {
        const title = formatRepoTitle(repo.name, lang).toLowerCase();
        const desc = getRepoDescription(repo, lang, '').toLowerCase();
        const tags = (CURATED_REPO_META[repo.name]?.tags || []).join(' ').toLowerCase();
        const topics = (repo.topics || []).join(' ').toLowerCase();
        const hay = `${repo.name.toLowerCase()} ${title} ${desc} ${(repo.language || '').toLowerCase()} ${tags} ${topics}`;
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'stars') {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'size') {
        return (b.size || 0) - (a.size || 0);
      }
      return new Date(b.pushed_at) - new Date(a.pushed_at);
    });
  }, [baseRepos, category, selectedLanguage, search, sortBy, lang]);

  const hasActiveFilters =
    search.trim() !== '' || category !== 'all' || selectedLanguage !== 'all';

  const resetFilters = () => {
    setSearch('');
    setCategory('all');
    setSelectedLanguage('all');
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase">
            {t.projects.eyebrow}
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t.projects.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">{t.projects.subtitle}</p>
        </div>

        <div className="font-mono text-xs text-zinc-400">
          {t.projects.showing}{' '}
          <span className="font-semibold text-zinc-100">{filteredRepos.length}</span> {t.projects.of}{' '}
          <span className="text-zinc-300">{baseRepos.length}</span> {t.projects.reposLabel}
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-white/[0.08] bg-[#111114] p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              className="w-full rounded-lg border border-white/[0.08] bg-black/40 py-2.5 pr-9 pl-10 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-zinc-500"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex items-center">
              <Code2 className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-500" />
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                aria-label={t.projects.allLanguages}
                className="rounded-lg border border-white/[0.08] bg-black/40 py-2.5 pr-8 pl-8 text-xs font-medium text-zinc-200 outline-none transition focus:border-zinc-500 cursor-pointer"
              >
                <option value="all" className="bg-zinc-900">
                  {t.projects.allLanguages}
                </option>
                {languages.map((item) => (
                  <option key={item.name} value={item.name} className="bg-zinc-900">
                    {item.name} ({item.count})
                  </option>
                ))}
              </select>
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort repositories"
                className="rounded-lg border border-white/[0.08] bg-black/40 py-2.5 pr-8 pl-8 text-xs font-medium text-zinc-200 outline-none transition focus:border-zinc-500 cursor-pointer"
              >
                <option value="recent" className="bg-zinc-900">
                  {t.projects.sortRecent}
                </option>
                <option value="stars" className="bg-zinc-900">
                  {t.projects.sortStars}
                </option>
                <option value="size" className="bg-zinc-900">
                  {t.projects.sortSize}
                </option>
                <option value="name" className="bg-zinc-900">
                  {t.projects.sortName}
                </option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3.5">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              const label = cat === 'all' ? t.projects.allCategories : t.domains.items[cat];
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'border border-white/[0.07] bg-white/[0.02] text-zinc-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? 'text-zinc-600' : 'text-zinc-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-zinc-400 select-none cursor-pointer">
            <input
              type="checkbox"
              checked={showMeta}
              onChange={(e) => setShowMeta(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-white/20 bg-black accent-zinc-200 cursor-pointer"
            />
            <span>{t.projects.showMeta}</span>
          </label>
        </div>
      </div>

      {filteredRepos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#111114] px-6 py-16 text-center">
          <FolderGit2 className="h-9 w-9 text-zinc-600" />
          <h3 className="mt-4 font-display text-base font-semibold text-zinc-200">
            {t.projects.emptyTitle}
          </h3>
          <p className="mt-1 text-sm text-zinc-500">{t.projects.emptySubtitle}</p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-white cursor-pointer"
            >
              {t.projects.clearFilters}
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo) => {
            const title = formatRepoTitle(repo.name, lang);
            const description = getRepoDescription(repo, lang, t.projects.noDescription);
            const categoryLabel = t.domains.items[repo.category] || repo.category;

            return (
              <BentoCard
                key={repo.id || repo.name}
                onClick={() => onOpenRepo(repo)}
                className="group flex cursor-pointer flex-col justify-between p-5 transition hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 text-[11px] font-medium text-zinc-400">
                      {categoryLabel}
                    </span>

                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${repo.name} on GitHub`}
                      className="rounded-lg p-1 text-zinc-500 transition hover:bg-white/[0.06] hover:text-zinc-100"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <h3 className="mt-3 font-display text-base font-semibold leading-snug text-zinc-100 transition group-hover:text-white">
                    {title}
                  </h3>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-500">{repo.name}</p>

                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-zinc-400">
                    {description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3.5 text-[11px] text-zinc-500">
                  <div className="flex items-center gap-2.5">
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-zinc-300">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#a1a1aa' }}
                        />
                        {repo.language}
                      </span>
                    ) : (
                      <span className="font-mono text-zinc-500">{formatRepoSize(repo.size)}</span>
                    )}
                    {repo.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-zinc-300">
                        <Star className="h-3 w-3" />
                        {repo.stargazers_count}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono">{formatRelativeTime(repo.pushed_at, t.time)}</span>
                    <span className="inline-flex items-center gap-1 text-zinc-300 opacity-0 transition group-hover:opacity-100">
                      <BookOpen className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </BentoCard>
            );
          })}
        </div>
      )}
    </section>
  );
}
