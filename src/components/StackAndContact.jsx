import { useState } from 'react';
import { Check, Code2, Copy, Cpu, ExternalLink, Mail, Server } from 'lucide-react';
import { BentoCard } from './BentoCard';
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
      <section id="stack" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6">
          <span className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase">
            {t.stack.eyebrow}
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t.stack.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">{t.stack.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.stack.groups.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <BentoCard key={group.title} className="p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-zinc-100">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.07] bg-black/40 px-2.5 py-1.5 font-mono text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </BentoCard>
            );
          })}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6">
        <BentoCard className="p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase">
                {t.contact.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.contact.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {t.contact.subtitle}
              </p>
              <p className="mt-3 font-mono text-xs text-zinc-300">{CONTACT_EMAIL}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-white"
              >
                <Mail className="h-4 w-4" />
                {t.contact.emailBtn}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:text-white cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-zinc-100" />
                    <span className="text-zinc-100">{t.hero.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-400" />
                    <span>{t.contact.copyBtn}</span>
                  </>
                )}
              </button>

              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                <span>{t.contact.githubBtn}</span>
                <ExternalLink className="h-4 w-4 text-zinc-400" />
              </a>
            </div>
          </div>
        </BentoCard>

        <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Nicolas Uchimura</span>
          <span className="font-mono">{t.contact.footerNote}</span>
        </footer>
      </section>
    </>
  );
}
