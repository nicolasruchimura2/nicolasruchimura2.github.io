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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#344147] bg-[#171e22] shadow-lg shadow-black/35"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-[#2b363b] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#303d43] bg-[#20292e] px-2 py-0.5 font-mono text-xs text-[#c2cdd0]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#a1a1aa' }}
                    />
                    {repo.language}
                  </span>
                )}
                <span className="truncate font-mono text-xs text-[#89979d]">
                  {GITHUB_USERNAME}/{repo.name}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-xl font-semibold text-[#edf2f3] sm:text-2xl"
              >
                {title}
              </h3>

              {description && (
                <p className="mt-2 text-sm leading-relaxed text-[#a6b3b8]">{description}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.modal.close}
              className="shrink-0 rounded-md border border-[#303d43] bg-[#20292e] p-2 text-[#9eacb1] transition hover:border-[#53656d] hover:text-[#edf2f3] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#a0adb2]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#84939a]" />
              {t.modal.created}: <strong className="text-[#d3dcdf]">{formatShortDate(repo.created_at, lang)}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#84939a]" />
              {t.modal.updated}: <strong className="text-[#d3dcdf]">{formatShortDate(repo.pushed_at, lang)}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono">
              <GitBranch className="h-3.5 w-3.5 text-[#84939a]" />
              {repo.default_branch || 'main'}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono">
              <HardDrive className="h-3.5 w-3.5 text-[#84939a]" />
              {formatRepoSize(repo.size)}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#c6d6da] px-3.5 py-2 text-xs font-semibold text-[#172126] transition hover:bg-[#d5e0e3]"
            >
              {t.modal.openRepo}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            {safeHomepage && (
              <a
                href={safeHomepage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#35444a] bg-[#1c2529] px-3.5 py-2 text-xs font-semibold text-[#c1cdd0] transition hover:border-[#53656d] hover:bg-[#222c31]"
              >
                {t.modal.openDemo}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={handleCopyClone}
              className="inline-flex items-center gap-2 rounded-md border border-[#303d43] bg-[#20292e] px-3.5 py-2 font-mono text-xs text-[#b2bec2] transition hover:border-[#53656d] hover:text-[#e8edef] cursor-pointer"
            >
              {copiedClone ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#b5cbd1]" />
                  <span className="text-[#b5cbd1]">{t.modal.cloned}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#84939a]" />
                  <span>{t.modal.copyClone}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#89979d]">
            <BookOpen className="h-3.5 w-3.5 text-[#a0adb2]" />
            <span>README.md</span>
          </div>

          {loadingReadme ? (
            <div className="flex items-center gap-3 rounded-lg border border-[#2b363b] bg-[#20292e] p-6 text-sm text-[#a0adb2]">
              <Loader2 className="h-4 w-4 animate-spin text-[#a4c2cc]" />
              <span>{t.modal.loadingReadme}</span>
            </div>
          ) : readme ? (
            <div className="readme-prose rounded-lg border border-[#2b363b] bg-[#12191d] p-5">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  a: ({ node, ...props }) => (
                    <a {...props} target="_blank" rel="noopener noreferrer" />
                  ),
                }}
              >
                {readme}
              </ReactMarkdown>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#3b494f] bg-[#12191d] px-6 py-10 text-center">
              <FileCode2 className="h-8 w-8 text-[#82939a]" />
              <h4 className="mt-3 font-display text-sm font-semibold text-[#d3dcdf]">
                {t.modal.noReadmeTitle}
              </h4>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-[#89979d]">
                {t.modal.noReadmeText}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
