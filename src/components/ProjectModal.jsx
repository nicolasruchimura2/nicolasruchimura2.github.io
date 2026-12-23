import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  BookOpen,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  FileCode2,
  GitBranch,
  HardDrive,
  Loader2,
  X,
} from 'lucide-react';
import {
  formatRepoTitle,
  getRepoDescription,
  GITHUB_USERNAME,
  LANGUAGE_COLORS,
} from '../data/projectMetadata';
import {
  formatRepoSize,
  formatShortDate,
  rewriteMarkdownRelativeLinks,
} from '../utils/formatters';

export function ProjectModal({ repo, lang, t, onClose }) {
  const [readme, setReadme] = useState(null);
  const [loadingReadme, setLoadingReadme] = useState(false);
  const [copiedClone, setCopiedClone] = useState(false);

  useEffect(() => {
    if (!repo) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [repo, onClose]);

  useEffect(() => {
    if (!repo) return undefined;
    let cancelled = false;

    async function loadReadme() {
      setLoadingReadme(true);
      setReadme(null);

      const branch = repo.default_branch || 'main';
      const candidates = ['README.md', 'readme.md', 'Readme.md'];

      for (const filename of candidates) {
        try {
          const url = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repo.name}/${branch}/${filename}`;
          const res = await fetch(url);
          if (res.ok) {
            const text = await res.text();
            if (!cancelled && text.trim().length > 0) {
              setReadme(rewriteMarkdownRelativeLinks(text, GITHUB_USERNAME, repo.name, branch));
              setLoadingReadme(false);
              return;
            }
          }
        } catch {}
      }

      if (!cancelled) {
        setReadme(null);
        setLoadingReadme(false);
      }
    }

    loadReadme();
    return () => {
      cancelled = true;
    };
  }, [repo]);

  if (!repo) return null;

  const title = formatRepoTitle(repo.name, lang);
  const description = getRepoDescription(repo, lang, '');
  const cloneCmd = `git clone https://github.com/${GITHUB_USERNAME}/${repo.name}.git`;
  const safeHomepage = (() => {
    if (!repo.homepage || typeof repo.homepage !== 'string') return null;
    const raw = repo.homepage.trim();
    if (!raw) return null;
    const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      const parsed = new URL(candidate);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null;
    } catch {
      return null;
    }
  })();

  const handleCopyClone = async () => {
    try {
      await navigator.clipboard.writeText(cloneCmd);
      setCopiedClone(true);
      setTimeout(() => setCopiedClone(false), 2000);
    } catch {}
  };

  const metaIcon = 'h-4 w-4 text-fg-3';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-up relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line-strong bg-card shadow-2xl shadow-black/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-line p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-3">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5 text-fg-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#a3a9b8' }}
                    />
                    {repo.language}
                  </span>
                )}
                <span className="truncate">
                  {GITHUB_USERNAME}/{repo.name}
                </span>
              </p>

              <h3 id="project-modal-title" className="mt-3 text-2xl leading-8 font-medium text-fg">
                {title}
              </h3>

              {description && <p className="mt-2 text-[15px] leading-6 text-fg-2">{description}</p>}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.modal.close}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <dl className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-fg-3">
            <div className="inline-flex items-center gap-2">
              <Calendar className={metaIcon} strokeWidth={1.5} />
              <dt>{t.modal.created}</dt>
              <dd className="text-fg-2">{formatShortDate(repo.created_at, lang)}</dd>
            </div>
            <div className="inline-flex items-center gap-2">
              <Calendar className={metaIcon} strokeWidth={1.5} />
              <dt>{t.modal.updated}</dt>
              <dd className="text-fg-2">{formatShortDate(repo.pushed_at, lang)}</dd>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs">
              <GitBranch className={metaIcon} strokeWidth={1.5} />
              <dt className="sr-only">{t.modal.branch}</dt>
              <dd className="text-fg-2">{repo.default_branch || 'main'}</dd>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs">
              <HardDrive className={metaIcon} strokeWidth={1.5} />
              <dt className="sr-only">{t.modal.size}</dt>
              <dd className="tabular text-fg-2">{formatRepoSize(repo.size)}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-fg px-4 text-sm font-medium text-page transition-colors hover:bg-white"
            >
              {t.modal.openRepo}
              <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
            </a>

            {safeHomepage && (
              <a
                href={safeHomepage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-raised px-4 text-sm font-medium text-fg transition-colors hover:border-line-strong"
              >
                {t.modal.openDemo}
                <ExternalLink className="h-4 w-4 text-fg-3" strokeWidth={1.5} />
              </a>
            )}

            <button
              type="button"
              onClick={handleCopyClone}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-line px-3 font-mono text-xs text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
            >
              {copiedClone ? (
                <Check className="h-4 w-4 text-positive" strokeWidth={1.5} />
              ) : (
                <Copy className="h-4 w-4 text-fg-3" strokeWidth={1.5} />
              )}
              <span>{copiedClone ? t.modal.cloned : t.modal.copyClone}</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <p className="mb-3 flex items-center gap-2 font-mono text-xs text-fg-3">
            <BookOpen className="h-4 w-4" strokeWidth={1.5} />
            README.md
          </p>

          {loadingReadme ? (
            <div className="flex items-center gap-3 rounded-xl border border-line bg-page p-6 text-sm text-fg-2">
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
              <span>{t.modal.loadingReadme}</span>
            </div>
          ) : readme ? (
            <div className="readme-prose rounded-xl border border-line bg-page p-6">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  a: ({ node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
                }}
              >
                {readme}
              </ReactMarkdown>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line-strong px-6 py-12 text-center">
              <FileCode2 className="h-8 w-8 text-fg-3" strokeWidth={1.5} />
              <h4 className="mt-3 text-sm font-medium text-fg">{t.modal.noReadmeTitle}</h4>
              <p className="mt-1 max-w-md text-sm leading-[22px] text-fg-2">{t.modal.noReadmeText}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
