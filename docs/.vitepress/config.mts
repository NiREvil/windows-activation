import { defineConfig, type DefaultTheme, type HeadConfig } from 'vitepress';
import footnote from 'markdown-it-footnote';
import attrs from 'markdown-it-attrs';
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs';
import { autoSidebar } from './sidebar';

// Site constants

const base = '/windows-activation/';
const repo = 'https://github.com/NiREvil/windows-activation';
const hostname = 'https://nirevil.github.io';
const siteUrl = `${hostname}${base}`;
const year = new Date().getFullYear();

// Local search (with Persian UI)

const searchFa: Partial<Omit<DefaultTheme.LocalSearchOptions, 'locales'>> = {
  translations: {
    button: { buttonText: 'جستجو', buttonAriaLabel: 'جستجو' },
    modal: {
      displayDetails: 'نمایش جزئیات',
      resetButtonTitle: 'پاک کردن جستجو',
      backButtonTitle: 'بستن جستجو',
      noResultsText: 'نتیجه‌ای پیدا نشد برای',
      footer: {
        selectText: 'انتخاب',
        selectKeyAriaLabel: 'enter',
        navigateText: 'جابه‌جایی',
        navigateUpKeyAriaLabel: 'فلش بالا',
        navigateDownKeyAriaLabel: 'فلش پایین',
        closeText: 'بستن',
        closeKeyAriaLabel: 'escape',
      },
    },
  },
};



export default defineConfig({
  base,
  cleanUrls: true,
  ignoreDeadLinks: false,
  lastUpdated: true,
  metaChunk: true,

  sitemap: { hostname: siteUrl },

  head: [
    ['link', { rel: 'icon', href: `${base}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}logo.svg` }],
    [
      'link',
      {
        rel: 'preload',
        href: `${base}font/Vazirmatn-VariableFont.woff2`,
        as: 'font',
        type: 'font/woff2',
        crossorigin: '',
      },
    ],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#fcfbf9' }],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#141413' }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Freedom to Dream' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],

  // canonical, hreflang and OG tags per page
  transformHead({ pageData }) {
    const head: HeadConfig[] = [];
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
    const url = `${siteUrl}${path}`;
    const title = pageData.frontmatter.title || pageData.title || 'Freedom to Dream';
    const description = pageData.frontmatter.description || pageData.description;

    head.push(['link', { rel: 'canonical', href: url }]);
    head.push(['meta', { property: 'og:url', content: url }]);
    head.push(['meta', { property: 'og:title', content: title }]);
    if (description) head.push(['meta', { property: 'og:description', content: description }]);

    const enPath = path.replace(/^fa\//, '');
    head.push(['link', { rel: 'alternate', hreflang: 'en', href: `${siteUrl}${enPath}` }]);
    head.push(['link', { rel: 'alternate', hreflang: 'fa', href: `${siteUrl}fa/${enPath}` }]);
    head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: `${siteUrl}${enPath}` }]);
    return head;
  },

  markdown: {
    // line numbers got copied along with long commands on phones
    lineNumbers: false,
    image: { lazyLoading: true },
    theme: { light: 'github-light', dark: 'one-dark-pro' },
    languageAlias: { powerahell: 'powershell', ps: 'powershell', cmd: 'bat' },
    config: md => {
      md.use(footnote);
      md.use(attrs);
      md.use(tabsMarkdownPlugin);
    },
  },

  themeConfig: {
    logo: '/logo-h.svg',
    externalLinkIcon: true,
    outline: { level: [2, 3] },
    search: {
      provider: 'local',
      options: { locales: { fa: searchFa } },
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/NiREvil/' },
      { icon: 'telegram', link: 'https://t.me/F_NiREvil/6448' },
    ],
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      dir: 'ltr',
      title: 'Freedom to Dream',
      description: 'Instant Windows & Office Activation: 40–Second Solution',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Docs', link: '/wa/', activeMatch: '^/wa/(?!faq|chart)' },
          { text: 'Chart', link: '/wa/chart' },
          { text: 'FAQ', link: '/wa/faq' },
        ],
        sidebar: { '/wa/': autoSidebar('en') },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        outline: { label: 'On this page', level: [2, 3] },
        lastUpdated: {
          text: 'Last updated',
          formatOptions: { dateStyle: 'medium', timeStyle: 'short' },
        },
        editLink: {
          pattern: `${repo}/edit/main/docs/:path`,
          text: 'Edit this page on GitHub',
        },
        footer: {
          message: 'Built with VitePress',
          copyright: `© ${year} REvil — Sharing knowledge, one note at a time`,
        },
      },
    },
    fa: {
      label: 'فارسی',
      lang: 'fa-IR',
      dir: 'rtl',
      title: '',
      description: 'فعال‌سازی فوری ویندوز و آفیس: راه حل ۴۰ ثانیه‌ای',
      themeConfig: {
        nav: [
          { text: 'خانه', link: '/fa/' },
          { text: 'مستندات', link: '/fa/wa/', activeMatch: '^/fa/wa/(?!faq|chart)' },
          { text: 'جدول مقایسه', link: '/fa/wa/chart' },
          { text: 'سوالات متداول', link: '/fa/wa/faq' },
        ],
        sidebar: { '/fa/wa/': autoSidebar('fa') },
        editLink: {
          pattern: `${repo}/edit/main/docs/:path`,
          text: 'این صفحه را در گیت‌هاب ویرایش کنید',
        },
        docFooter: { prev: 'صفحه قبلی', next: 'صفحه بعدی' },
        outline: { label: 'در این صفحه', level: [2, 3] },
        lastUpdated: {
          text: 'آخرین بروزرسانی',
          formatOptions: { dateStyle: 'medium', timeStyle: 'short' },
        },
        returnToTopLabel: 'بازگشت به بالا',
        sidebarMenuLabel: 'منو',
        darkModeSwitchLabel: 'حالت نمایش',
        lightModeSwitchTitle: 'رفتن به حالت روشن',
        darkModeSwitchTitle: 'رفتن به حالت تاریک',
        langMenuLabel: 'تغییر زبان',
        skipToContentLabel: 'رفتن به محتوا',
        notFound: {
          title: 'صفحه پیدا نشد',
          quote: 'به نظر می‌رسد این صفحه وجود ندارد یا جابه‌جا شده است.',
          linkLabel: 'بازگشت به خانه',
          linkText: 'بازگشت به خانه',
        },
        footer: {
          message: 'ساخته‌شده با VitePress',
          copyright: `© ${year} REvil — Sharing knowledge, one note at a time`,
        },
      },
    },
  },

  vite: {
    build: { chunkSizeWarningLimit: 1500 },
  },
});
