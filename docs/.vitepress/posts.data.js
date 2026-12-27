import { createContentLoader } from 'vitepress';

const EXCERPT_MAX_LENGTH = 160;
const MAX_POSTS_PER_LANG = 6;

function stripHtmlAndTruncate(html, maxLength) {
  if (!html) return '';
  const text = html
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/&ZeroWidthSpace;|&nbsp;|&#8203;/gi, ' ')
    .replace(/\s\s+/g, ' ')
    .trim();
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
}

function estimateReadingMinutes(src = '') {
  const words = src.replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/**
 * Collects the newest pages per language for the home pages.
 * URLs are returned WITHOUT the site base — components add it with `withBase`.
 */
export default createContentLoader(['wa/*.md', 'fa/wa/*.md'], {
  excerpt: true,
  includeSrc: true,
  transform(raw) {
    const posts = raw
      .filter(({ frontmatter }) => frontmatter?.title)
      .map(({ url, frontmatter, excerpt, src }) => {
        const lang = url.startsWith('/fa/') ? 'fa' : 'en';
        const time = frontmatter.date ? +new Date(frontmatter.date) : 0;
        const date = new Date(time || Date.now());
        return {
          title: frontmatter.title,
          url,
          lang,
          time: Number.isNaN(time) ? 0 : time,
          excerpt: stripHtmlAndTruncate(frontmatter.description || excerpt, EXCERPT_MAX_LENGTH),
          minutes: estimateReadingMinutes(src),
          dateString: date.toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
          isoDate: date.toISOString().slice(0, 10),
        };
      })
      .sort((a, b) => b.time - a.time);

    return {
      en: posts.filter(p => p.lang === 'en').slice(0, MAX_POSTS_PER_LANG),
      fa: posts.filter(p => p.lang === 'fa').slice(0, MAX_POSTS_PER_LANG),
    };
  },
});
