import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { CONTACT_EMAIL, GITHUB_USERNAME } from '../data/projectMetadata';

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
      <section id="stack" className="mx-auto max-w-7xl border-t border-[#2b363b] px-5 py-14 sm:px-8">
        <div className="mb-7">
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#a4c2cc] uppercase">
            {t.stack.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#edf2f3] sm:text-4xl">
            {t.stack.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#a6b3b8]">{t.stack.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-3">
          {t.stack.groups.map((group, idx) => (
            <div key={group.title} className="border-t border-[#344147] pt-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] text-[#82939a]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-base font-semibold text-[#d8e1e3]">
                  {group.title}
                </h3>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm leading-5 text-[#a6b3b8]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
        <div className="rounded-xl bg-[#1a2a31] px-6 py-8 sm:px-9 sm:py-10">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#a4c2cc] uppercase">
                {t.contact.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#edf2f3] sm:text-3xl">
                {t.contact.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#b8c5c9] sm:text-[15px]">
                {t.contact.subtitle}
              </p>
              <p className="mt-4 font-mono text-sm text-[#e2eaec]">{CONTACT_EMAIL}</p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#c6d6da] px-4 py-2.5 text-sm font-semibold text-[#172126] transition hover:bg-[#d5e0e3]"
              >
                <Mail className="h-4 w-4" />
                {t.contact.emailBtn}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-md border border-[#42545b] bg-transparent px-4 py-2.5 text-sm font-medium text-[#d4dfe2] transition hover:border-[#63777f] hover:bg-white/[0.04] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#c6d6da]" />
                    <span className="text-[#dce7e9]">{t.hero.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#9cadb2]" />
                    <span>{t.contact.copyBtn}</span>
                  </>
                )}
              </button>

              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-transparent px-3 py-2.5 text-sm font-medium text-[#b8c5c9] transition hover:text-[#edf2f3]"
              >
                <span>{t.contact.githubBtn}</span>
                <ExternalLink className="h-4 w-4 text-[#9cadb2]" />
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#2b363b] pt-5 text-xs text-[#89979d] sm:flex-row">
          <span>© {new Date().getFullYear()} Nicolas Uchimura</span>
          <span className="font-mono text-[11px]">{t.contact.footerNote}</span>
        </footer>
      </section>
    </>
  );
}
