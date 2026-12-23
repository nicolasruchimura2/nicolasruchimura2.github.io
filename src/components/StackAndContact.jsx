import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Cpu, Mail, Server } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { CONTACT_EMAIL, GITHUB_USERNAME } from '../data/projectMetadata';

const GROUP_ICONS = [Code2, Server, Cpu];

export function StackAndContact({ t }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <>
      <section id="stack" className="mx-auto max-w-6xl scroll-mt-14 px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.stack.eyebrow} title={t.stack.title} subtitle={t.stack.subtitle} />

        <div className="rounded-2xl border border-line bg-card">
          {t.stack.groups.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <div
                key={group.title}
                className={`grid grid-cols-1 gap-4 p-6 md:grid-cols-[232px_minmax(0,1fr)] md:gap-8 ${
                  idx > 0 ? 'border-t border-line' : ''
                }`}
              >
                <h3 className="flex h-8 items-center gap-2 text-sm font-medium text-fg">
                  <Icon className="h-4 w-4 text-fg-3" strokeWidth={1.5} />
                  {group.title}
                </h3>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex h-8 items-center rounded-md border border-line bg-raised px-3 font-mono text-xs text-fg-2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl scroll-mt-14 px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-line bg-card p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-fg-3">{t.contact.eyebrow}</p>
              <h2 className="mt-2 text-[28px] leading-9 font-medium tracking-[-0.01em] text-fg">
                {t.contact.title}
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-fg-2">{t.contact.subtitle}</p>
              <p className="mt-4 font-mono text-sm text-fg">{CONTACT_EMAIL}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-fg px-5 text-sm font-medium text-page shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-[background-color,transform] hover:bg-white active:scale-[0.98]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                {t.contact.emailBtn}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-raised px-5 text-sm font-medium text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[border-color,transform] hover:border-line-strong active:scale-[0.98]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-positive" strokeWidth={1.5} />
                ) : (
                  <Copy className="h-4 w-4 text-fg-3" strokeWidth={1.5} />
                )}
                <span>{copied ? t.hero.copied : t.contact.copyBtn}</span>
              </button>

              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1 rounded-lg px-3 text-sm text-fg-2 transition-colors hover:text-fg"
              >
                {t.contact.githubBtn}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm text-fg-3 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Nicolas Uchimura</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="rounded font-mono text-xs transition-colors hover:text-fg"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded transition-colors hover:text-fg"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
            <span className="font-mono text-xs">{t.contact.footerNote}</span>
          </div>
        </footer>
      </section>
    </>
  );
}
