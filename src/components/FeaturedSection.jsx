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
    <section id="featured" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase">
            {t.featured.eyebrow}
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t.featured.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">{t.featured.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
              className="group flex cursor-pointer flex-col justify-between p-6 transition hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                    {categoryLabel}
                  </span>

                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
                    {repo.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1 text-zinc-300">
                        <Star className="h-3.5 w-3.5" />
                        {repo.stargazers_count}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatRelativeTime(repo.pushed_at, t.time)}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-zinc-100 transition group-hover:text-white sm:text-xl">
                  {title}
                </h3>
                <p className="mt-0.5 truncate font-mono text-xs text-zinc-500">{repo.name}</p>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                  {description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-black/40 px-2 py-0.5 font-mono text-[11px] text-zinc-200">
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
                      className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-zinc-400"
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-zinc-400" />
                    {t.featured.readMore}
                  </button>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-transparent px-2.5 py-1 text-xs font-medium text-zinc-400 transition hover:border-white/20 hover:text-zinc-100"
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
