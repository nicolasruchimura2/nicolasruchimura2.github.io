import { ArrowUpRight, BookOpen, Clock, Star } from 'lucide-react';
import { BentoCard } from './BentoCard';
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
    <section id="featured" className="mx-auto max-w-7xl border-t border-[#dce2e3] px-5 py-14 sm:px-8">
      <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#52758a] uppercase">
            {t.featured.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#18232d] sm:text-4xl">
            {t.featured.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#62717b]">{t.featured.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {featuredRepos.map((repo) => {
          const curated = CURATED_REPO_META[repo.name];
          const title = formatRepoTitle(repo.name, lang);
          const description = getRepoDescription(repo, lang, t.projects.noDescription);
          const rawTags =
            repo.topics && repo.topics.length > 0
              ? repo.topics.slice(0, 4)
              : curated?.tags || [];
          const tags = rawTags.filter(
            (tag) => !repo.language || tag.toLowerCase() !== repo.language.toLowerCase()
          );
          const categoryLabel = t.domains.items[repo.category] || repo.category;

          return (
            <BentoCard
              key={repo.id || repo.name}
              onClick={() => onOpenRepo(repo)}
              className="group flex cursor-pointer flex-col justify-between p-6 transition-colors sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold tracking-[0.08em] text-[#52758a] uppercase">
                    {categoryLabel}
                  </span>

                  <div className="flex items-center gap-3 font-mono text-xs text-[#78858c]">
                    {repo.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1 text-[#53616b]">
                        <Star className="h-3.5 w-3.5 text-[#8b7853]" />
                        {repo.stargazers_count}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#89969c]" />
                      {formatRelativeTime(repo.pushed_at, t.time)}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-[#18232d] transition group-hover:text-[#315f78] sm:text-xl">
                  {title}
                </h3>
                <p className="mt-1 truncate font-mono text-[11px] text-[#87949b]">{repo.name}</p>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#62717b]">
                  {description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e9e9] pt-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#45545d]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#a1a1aa' }}
                      />
                      {repo.language}
                    </span>
                  )}
                  {tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="border-l border-[#dce2e3] pl-2 text-[11px] text-[#78858c]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenRepo(repo);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#d6dfe1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#45545d] transition hover:border-[#afc0c6] hover:text-[#1d3c50] cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#7b8990]" />
                    {t.featured.readMore}
                  </button>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-md border border-transparent px-2 py-1.5 text-xs font-medium text-[#687780] transition hover:text-[#1d3c50]"
                  >
                    {t.featured.openGithub}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}
