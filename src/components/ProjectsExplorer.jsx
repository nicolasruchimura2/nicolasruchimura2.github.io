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
    <section id="projects" className="mx-auto max-w-7xl border-t border-[#dce2e3] px-5 py-14 sm:px-8">
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#52758a] uppercase">
            {t.projects.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#18232d] sm:text-4xl">
            {t.projects.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#62717b]">{t.projects.subtitle}</p>
        </div>

        <div className="font-mono text-xs text-[#78858c]">
          {t.projects.showing}{' '}
          <span className="font-semibold text-[#18232d]">{filteredRepos.length}</span> {t.projects.of}{' '}
          <span className="text-[#45545d]">{baseRepos.length}</span> {t.projects.reposLabel}
        </div>
      </div>

      <div className="mb-6 rounded-xl border border-[#dce2e3] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#87949b]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              className="w-full rounded-md border border-[#dce2e3] bg-[#f7f9f8] py-2.5 pr-9 pl-10 text-sm text-[#18232d] placeholder-[#8c999f] outline-none transition focus:border-[#7796a3]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label={t.projects.clearSearch}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#87949b] hover:text-[#18232d] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex items-center">
              <Code2 className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#87949b]" />
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                aria-label={t.projects.allLanguages}
                className="rounded-md border border-[#dce2e3] bg-[#f7f9f8] py-2.5 pr-8 pl-8 text-xs font-medium text-[#45545d] outline-none transition focus:border-[#7796a3] cursor-pointer"
              >
                <option value="all">
                  {t.projects.allLanguages}
                </option>
                {languages.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} ({item.count})
                  </option>
                ))}
              </select>
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#87949b]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort repositories"
                className="rounded-md border border-[#dce2e3] bg-[#f7f9f8] py-2.5 pr-8 pl-8 text-xs font-medium text-[#45545d] outline-none transition focus:border-[#7796a3] cursor-pointer"
              >
                <option value="recent">
                  {t.projects.sortRecent}
                </option>
                <option value="stars">
                  {t.projects.sortStars}
                </option>
                <option value="size">
                  {t.projects.sortSize}
                </option>
                <option value="name">
                  {t.projects.sortName}
                </option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e9e9] pt-4">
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
                      ? 'bg-[#1d3c50] text-white'
                      : 'border border-[#e0e6e6] bg-white text-[#53616b] hover:border-[#afc0c6] hover:text-[#1d3c50]'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? 'text-[#c6d6dc]' : 'text-[#87949b]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[#687780] select-none cursor-pointer">
            <input
              type="checkbox"
              checked={showMeta}
              onChange={(e) => setShowMeta(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-[#bdc9cc] bg-white accent-[#315f78] cursor-pointer"
            />
            <span>{t.projects.showMeta}</span>
          </label>
        </div>
      </div>

      {filteredRepos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#cbd5d7] bg-white px-6 py-16 text-center">
          <FolderGit2 className="h-9 w-9 text-[#82929a]" />
          <h3 className="mt-4 font-display text-base font-semibold text-[#34444f]">
            {t.projects.emptyTitle}
          </h3>
          <p className="mt-1 text-sm text-[#78858c]">{t.projects.emptySubtitle}</p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-md bg-[#1d3c50] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#274d63] cursor-pointer"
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
                className="group flex cursor-pointer flex-col justify-between p-5 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.08em] text-[#52758a] uppercase">
                      {categoryLabel}
                    </span>

                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${repo.name} on GitHub`}
                      className="rounded-md p-1 text-[#87949b] transition hover:bg-[#eef2f1] hover:text-[#1d3c50]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <h3 className="mt-3 font-display text-base font-semibold leading-snug text-[#18232d] transition group-hover:text-[#315f78]">
                    {title}
                  </h3>
                  <p className="mt-1 truncate font-mono text-[10px] text-[#87949b]">{repo.name}</p>

                  <p className="mt-3 line-clamp-3 text-xs leading-5 text-[#62717b]">
                    {description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#e5e9e9] pt-3.5 text-[11px] text-[#78858c]">
                  <div className="flex items-center gap-2.5">
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[#45545d]">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#a1a1aa' }}
                        />
                        {repo.language}
                      </span>
                    ) : (
                      <span className="font-mono text-[#78858c]">{formatRepoSize(repo.size)}</span>
                    )}
                    {repo.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-[#53616b]">
                        <Star className="h-3 w-3" />
                        {repo.stargazers_count}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono">{formatRelativeTime(repo.pushed_at, t.time)}</span>
                    <span className="inline-flex items-center gap-1 text-[#315f78] opacity-0 transition group-hover:opacity-100">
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
