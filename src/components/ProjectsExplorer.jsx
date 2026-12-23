import { useMemo } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  FolderGit2,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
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

  const selectClass =
    'h-10 w-full min-w-0 cursor-pointer appearance-none truncate rounded-lg border border-line bg-page pr-8 pl-9 text-sm text-fg outline-none transition-colors hover:border-line-strong focus:border-line-strong';

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-14 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        subtitle={t.projects.subtitle}
        aside={
          <p className="tabular shrink-0 font-mono text-xs text-fg-3">
            {t.projects.showing} <span className="text-fg">{filteredRepos.length}</span> {t.projects.of}{' '}
            {baseRepos.length} {t.projects.reposLabel}
          </p>
        }
      />

      <div className="mb-6 rounded-2xl border border-line bg-card p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-fg-3"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              aria-label={t.projects.searchPlaceholder}
              className="h-10 w-full rounded-lg border border-line bg-page pr-10 pl-9 text-sm text-fg placeholder-fg-3 outline-none transition-colors hover:border-line-strong focus:border-line-strong"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label={t.projects.clearSearch}
                className="absolute top-1/2 right-2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-fg-3 transition-colors hover:text-fg"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
            <div className="relative flex items-center">
              <Code2 className="pointer-events-none absolute left-3 h-4 w-4 text-fg-3" strokeWidth={1.5} />
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                aria-label={t.projects.allLanguages}
                className={selectClass}
              >
                <option value="all">{t.projects.allLanguages}</option>
                {languages.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} ({item.count})
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-fg-3" strokeWidth={1.5} />
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal
                className="pointer-events-none absolute left-3 h-4 w-4 text-fg-3"
                strokeWidth={1.5}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort repositories"
                className={selectClass}
              >
                <option value="recent">{t.projects.sortRecent}</option>
                <option value="stars">{t.projects.sortStars}</option>
                <option value="size">{t.projects.sortSize}</option>
                <option value="name">{t.projects.sortName}</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-fg-3" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <div className="flex flex-wrap gap-1">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              const label = cat === 'all' ? t.projects.allCategories : t.domains.items[cat];
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`inline-flex h-8 cursor-pointer items-center gap-2 rounded-md px-3 text-sm transition-colors ${
                    active
                      ? 'bg-accent-soft text-accent'
                      : 'text-fg-2 hover:bg-raised hover:text-fg'
                  }`}
                >
                  <span>{label}</span>
                  <span className={`tabular font-mono text-xs ${active ? 'text-accent/70' : 'text-fg-3'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-fg-2 select-none">
            <input
              type="checkbox"
              checked={showMeta}
              onChange={(e) => setShowMeta(e.target.checked)}
              className="h-4 w-4 cursor-pointer rounded accent-[#7cb0ff]"
            />
            <span>{t.projects.showMeta}</span>
          </label>
        </div>
      </div>

      {filteredRepos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center">
          <FolderGit2 className="h-8 w-8 text-fg-3" strokeWidth={1.5} />
          <h3 className="mt-4 text-base font-medium text-fg">{t.projects.emptyTitle}</h3>
          <p className="mt-1 text-sm text-fg-2">{t.projects.emptySubtitle}</p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex h-9 cursor-pointer items-center rounded-lg bg-fg px-4 text-sm font-medium text-page transition-colors hover:bg-white"
            >
              {t.projects.clearFilters}
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line bg-card">
          <table className="w-full table-fixed text-left">
            <colgroup>
              <col />
              <col className="hidden w-52 lg:table-column" />
              <col className="hidden w-44 sm:table-column" />
              <col className="hidden w-28 sm:table-column" />
              <col className="hidden w-14 sm:table-column" />
            </colgroup>
            <thead>
              <tr className="h-10 text-xs text-fg-3">
                <th scope="col" className="px-5 font-normal">{t.projects.colProject}</th>
                <th scope="col" className="hidden px-4 font-normal lg:table-cell">{t.projects.colArea}</th>
                <th scope="col" className="hidden px-4 font-normal sm:table-cell">{t.projects.colLanguage}</th>
                <th scope="col" className="hidden px-4 text-right font-normal sm:table-cell">{t.projects.colUpdated}</th>
                <th scope="col" className="hidden sm:table-cell">
                  <span className="sr-only">GitHub</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredRepos.map((repo) => {
                const title = formatRepoTitle(repo.name, lang);
                const description = getRepoDescription(repo, lang, t.projects.noDescription);
                const categoryLabel = t.domains.items[repo.category] || repo.category;
                const languageDot = (
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#a3a9b8' }}
                  />
                );

                return (
                  <tr
                    key={repo.id || repo.name}
                    onClick={() => onOpenRepo(repo)}
                    className="group cursor-pointer border-t border-line transition-colors hover:bg-[#141823]"
                  >
                    <td className="px-5 py-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenRepo(repo);
                          }}
                          className="min-w-0 cursor-pointer truncate rounded text-left text-sm font-medium text-fg"
                        >
                          {title}
                        </button>
                        {repo.stargazers_count > 0 && (
                          <span className="tabular inline-flex shrink-0 items-center gap-1 font-mono text-xs text-fg-3">
                            <Star className="h-3.5 w-3.5" strokeWidth={1.5} />
                            {repo.stargazers_count}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate text-[13px] leading-5 text-fg-3">{description}</p>
                      <p className="mt-1 flex items-center gap-2 font-mono text-xs text-fg-3 sm:hidden">
                        {repo.language ? (
                          <>
                            {languageDot}
                            {repo.language}
                          </>
                        ) : (
                          formatRepoSize(repo.size)
                        )}
                        <span aria-hidden="true">·</span>
                        {formatRelativeTime(repo.pushed_at, t.time)}
                      </p>
                    </td>
                    <td className="hidden truncate px-4 py-3 text-sm text-fg-2 lg:table-cell">{categoryLabel}</td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      {repo.language ? (
                        <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-fg-2">
                          {languageDot}
                          <span className="truncate">{repo.language}</span>
                        </span>
                      ) : (
                        <span className="font-mono text-xs text-fg-3">{formatRepoSize(repo.size)}</span>
                      )}
                    </td>
                    <td className="hidden px-4 py-3 text-right font-mono text-xs whitespace-nowrap text-fg-3 sm:table-cell">
                      {formatRelativeTime(repo.pushed_at, t.time)}
                    </td>
                    <td className="hidden py-3 pr-4 sm:table-cell">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${repo.name} on GitHub`}
                        className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-fg-3 transition-colors hover:bg-raised hover:text-fg"
                      >
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
