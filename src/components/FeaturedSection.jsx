import { ArrowUpRight, BookOpen, Star } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import {
  CURATED_REPO_META,
  formatRepoTitle,
  getRepoDescription,
  LANGUAGE_COLORS,
} from '../data/projectMetadata';
import { formatRelativeTime } from '../utils/formatters';

export function FeaturedSection({ repos, lang, t, onOpenRepo }) {
  const featuredRepos = [...repos]
    .filter((r) => !r.isMeta)
    .sort((a, b) => {
      const rankA = CURATED_REPO_META[a.name]?.featuredRank ?? 99;
      const rankB = CURATED_REPO_META[b.name]?.featuredRank ?? 99;
      if (rankA !== rankB) return rankA - rankB;
      if ((b.stargazers_count || 0) !== (a.stargazers_count || 0)) {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      }
      return new Date(b.pushed_at) - new Date(a.pushed_at);
    })
    .slice(0, 4);

  if (featuredRepos.length === 0) return null;

  return (
    <section id="featured" className="mx-auto max-w-6xl scroll-mt-14 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader eyebrow={t.featured.eyebrow} title={t.featured.title} subtitle={t.featured.subtitle} />

      <ol className="overflow-hidden rounded-2xl border border-line bg-card">
        {featuredRepos.map((repo, i) => {
          const curated = CURATED_REPO_META[repo.name];
          const title = formatRepoTitle(repo.name, lang);
          const description = getRepoDescription(repo, lang, t.projects.noDescription);
          const rawTags =
            repo.topics && repo.topics.length > 0 ? repo.topics.slice(0, 4) : curated?.tags || [];
          const tags = rawTags
            .filter((tag) => !repo.language || tag.toLowerCase() !== repo.language.toLowerCase())
            .slice(0, 2);
          const categoryLabel = t.domains.items[repo.category] || repo.category;

          return (
            <li
              key={repo.id || repo.name}
              onClick={() => onOpenRepo(repo)}
              className={`group grid cursor-pointer grid-cols-1 gap-4 p-6 transition-colors hover:bg-[#141823] md:grid-cols-[176px_minmax(0,1fr)_auto] md:gap-8 ${
                i > 0 ? 'border-t border-line' : ''
              }`}
            >
              <div className="flex items-center gap-3 text-sm md:flex-col md:items-start md:gap-1">
                <span className="text-fg-2">{categoryLabel}</span>
                <span className="font-mono text-xs text-fg-3">
                  {formatRelativeTime(repo.pushed_at, t.time)}
                </span>
                {repo.stargazers_count > 0 && (
                  <span className="tabular inline-flex items-center gap-1 font-mono text-xs text-fg-3">
                    <Star className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {repo.stargazers_count}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="text-xl leading-7 font-medium text-fg">{title}</h3>
                <p className="mt-2 line-clamp-3 max-w-2xl text-[15px] leading-6 text-fg-2">
                  {description}
                </p>
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-fg-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#a3a9b8' }}
                      />
                      {repo.language}
                    </span>
                  )}
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </p>
              </div>

              <div className="flex items-start gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenRepo(repo);
                  }}
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-line bg-raised px-3 text-sm text-fg transition-colors hover:border-line-strong"
                >
                  <BookOpen className="h-4 w-4 text-fg-3" strokeWidth={1.5} />
                  {t.featured.readMore}
                </button>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex h-9 items-center gap-1 rounded-lg px-3 text-sm text-fg-2 transition-colors hover:bg-raised hover:text-fg"
                >
                  {t.featured.openGithub}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
