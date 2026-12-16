export function formatRelativeTime(dateString, timeDict) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '-';

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return timeDict.today;
  if (diffDays === 1) return timeDict.yesterday;
  if (diffDays < 30) return timeDict.daysAgo(diffDays);
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return timeDict.monthsAgo(diffMonths);
  const diffYears = Math.floor(diffMonths / 12);
  return timeDict.yearsAgo(diffYears);
}

export function formatShortDate(dateString, lang = 'pt') {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-PT' : 'en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatRepoSize(kb) {
  if (!kb && kb !== 0) return '-';
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function rewriteMarkdownRelativeLinks(markdown, username, repoName, branch = 'main') {
  if (!markdown) return '';
  const rawBase = `https://raw.githubusercontent.com/${username}/${repoName}/${branch}/`;
  const blobBase = `https://github.com/${username}/${repoName}/blob/${branch}/`;

  let output = markdown.replace(/!\[([^\]]*)\]\((?!https?:\/\/|data:|#)([^)]+)\)/g, (_, alt, relPath) => {
    const clean = relPath.trim().replace(/^\.?\//, '');
    return `![${alt}](${rawBase}${clean})`;
  });

  output = output.replace(
    /(^|[^!])\[([^\]]+)\]\((?!https?:\/\/|mailto:|#|tel:)([^)]+)\)/g,
    (_, prefix, text, relPath) => {
      const clean = relPath.trim().replace(/^\.?\//, '');
      return `${prefix}[${text}](${blobBase}${clean})`;
    }
  );

  return output;
}
