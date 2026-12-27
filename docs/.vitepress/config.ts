import { defineConfig, type DefaultTheme, type HeadConfig } from 'vitepress';
import footnote from 'markdown-it-footnote';
import attrs from 'markdown-it-attrs';
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs';

/* -------------------------------------------------------------------------- */
/*  Site constants                                                            */
/* -------------------------------------------------------------------------- */

const base = '/windows-activation/';
const repo = 'https://github.com/NiREvil/windows-activation';
const hostname = 'https://nirevil.github.io';
const siteUrl = `${hostname}${base}`;
const brandColor = '#7c5cff';

/* -------------------------------------------------------------------------- */
/*  Sidebars                                                                  */
/* -------------------------------------------------------------------------- */

function sidebarEn(): DefaultTheme.SidebarItem[] {
  return [
    {
      text: 'Activation Guides',
      collapsed: false,
      items: [
        { text: 'HWID Activation', link: '/wa/' },
        { text: 'KMS Activation', link: '/wa/kms' },
        { text: 'Methods Chart', link: '/wa/chart' },
        { text: 'Download Windows / Office', link: '/wa/genuine-installation-media' },
      ],
    },
    {
      text: 'Activation Methods',
      collapsed: true,
      items: [
        { text: 'HWID Method Details', link: '/wa/hwid' },
        { text: 'Ohook Method Details', link: '/wa/ohook' },
        { text: 'TSforge Method Details', link: '/wa/tsforge' },
        { text: 'KMS38 Method Details', link: '/wa/kms38' },
        { text: 'Online KMS Method Details', link: '/wa/online_kms' },
        { text: 'Change Windows Edition', link: '/wa/change_windows_edition' },
        { text: 'Change Office Edition', link: '/wa/change_office_edition' },
        { text: '$OEM$ Folders', link: '/wa/oem-folder' },
        { text: 'Switches in Command line', link: '/wa/command_line_switches' },
      ],
    },
    {
      text: 'Technical Details',
      collapsed: true,
      items: [
        { text: 'Win 10 After End-Of-Life', link: '/wa/windows10_eol' },
        { text: 'Remove Malware', link: '/wa/remove_malware' },
        { text: 'Clean Install Windows', link: '/wa/clean_install_windows' },
        { text: 'Office License Is Not Genuine', link: '/wa/office-license-is-not-genuine' },
        { text: 'Licensing Servers Issue', link: '/wa/licensing-servers-issue' },
        { text: 'Issues Due To Gaming Spoofers', link: '/wa/issues_due_to_gaming_spoofers' },
        { text: 'Change Edition Issues', link: '/wa/change_edition_issues' },
        { text: 'Evaluation Editions', link: '/wa/evaluation_editions' },
        { text: 'Fix Powershell', link: '/wa/fix_powershell' },
        { text: 'Fix Windows Services', link: '/wa/fix_service' },
        { text: 'Fix WPA Registry', link: '/wa/fix-wpa-registry' },
        { text: 'In-place Repair Upgrade', link: '/wa/in-place_repair_upgrade' },
        { text: 'Office c2r Custom Install', link: '/wa/office_c2r' },
      ],
    },
    {
      text: 'Manual Activation Guides',
      collapsed: true,
      items: [
        { text: 'Manual HWID activation', link: '/wa/manual_hwid_activation' },
        { text: 'Manual Ohook activation', link: '/wa/manual_ohook_activation' },
        { text: 'Manual KMS38 activation', link: '/wa/manual_kms38_activation' },
      ],
    },
    {
      text: 'Support',
      collapsed: true,
      items: [
        { text: 'Troubleshoot', link: '/wa/troubleshoot' },
        { text: 'FAQ', link: '/wa/faq' },
        { text: 'Credits', link: '/wa/credits' },
      ],
    },
  ];
}

function sidebarFa(): DefaultTheme.SidebarItem[] {
  return [
    {
      text: 'راهنمای فعال‌سازی',
      collapsed: false,
      items: [
        { text: 'فعال‌سازی با روش HWID', link: '/fa/wa/' },
        { text: 'فعال‌سازی با روش KMS', link: '/fa/wa/kms' },
        { text: 'مقایسه انواع روش‌ها', link: '/fa/wa/chart' },
        { text: 'دانلود ویندوز – آفیس', link: '/fa/wa/genuine-installation-media' },
      ],
    },
    {
      text: 'روش‌های فعال‌سازی',
      collapsed: true,
      items: [
        { text: 'جزئیات روش HWID', link: '/fa/wa/hwid' },
        { text: 'جزئیات روش Ohook', link: '/fa/wa/ohook' },
        { text: 'جزئیات روش TSforge', link: '/fa/wa/tsforge' },
        { text: 'جزئیات روش KMS38', link: '/fa/wa/kms38' },
        { text: 'جزئیات روش Online KMS', link: '/fa/wa/online_kms' },
        { text: 'تغییر نسخه ویندوز', link: '/fa/wa/change_windows_edition' },
        { text: 'تغییر نسخه آفیس', link: '/fa/wa/change_office_edition' },
        { text: 'پوشه‌های $OEM$', link: '/fa/wa/oem-folder' },
        { text: 'سوئیچ‌ها در خط فرمان', link: '/fa/wa/command_line_switches' },
      ],
    },
    {
      text: 'جزئیات فنی',
      collapsed: true,
      items: [
        { text: 'ویندوز ۱۰ بعد از پایان پشتیبانی', link: '/fa/wa/windows10_eol' },
        { text: 'حذف بدافزارها', link: '/fa/wa/remove_malware' },
        { text: 'نصب تمیز و اصولی ویندوز', link: '/fa/wa/clean_install_windows' },
        { text: 'لایسنس آفیس اصل نیست', link: '/fa/wa/office-license-is-not-genuine' },
        { text: 'مشکل سرورهای لایسنس', link: '/fa/wa/licensing-servers-issue' },
        { text: 'مشکلات ناشی از اسپوفرهای گیم', link: '/fa/wa/issues_due_to_gaming_spoofers' },
        { text: 'مشکلات تغییر نسخه', link: '/fa/wa/change_edition_issues' },
        { text: 'نسخه‌های ارزیابی', link: '/fa/wa/evaluation_editions' },
        { text: 'رفع مشکل پاورشل', link: '/fa/wa/fix_powershell' },
        { text: 'رفع مشکل سرویس‌های ویندوز', link: '/fa/wa/fix_service' },
        { text: 'رفع مشکل رجیستری WPA', link: '/fa/wa/fix-wpa-registry' },
        { text: 'آپگرید تعمیری در محل', link: '/fa/wa/in-place_repair_upgrade' },
        { text: 'نصب سفارشی Office c2r', link: '/fa/wa/office_c2r' },
      ],
    },
    {
      text: 'راهنمای فعال‌سازی دستی',
      collapsed: true,
      items: [
        { text: 'نصب دستی HWID', link: '/fa/wa/manual_hwid_activation' },
        { text: 'نصب دستی Ohook', link: '/fa/wa/manual_ohook_activation' },
        { text: 'نصب دستی KMS38', link: '/fa/wa/manual_kms38_activation' },
      ],
    },
    {
      text: 'پشتیبانی',
      collapsed: true,
      items: [
        { text: 'گزارش مشکلات', link: '/fa/wa/troubleshoot' },
        { text: 'سوالات متداول', link: '/fa/wa/faq' },
        { text: 'منابع', link: '/fa/wa/credits' },
      ],
    },
  ];
}

/* -------------------------------------------------------------------------- */
/*  Local search (with Persian UI)                                            */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*  Config                                                                    */
/* -------------------------------------------------------------------------- */

export default defineConfig({
  base,
  cleanUrls: true,
  ignoreDeadLinks: true,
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
    ['meta', { name: 'theme-color', content: brandColor }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Freedom to Dream' }],
    ['meta', { property: 'og:image', content: `${siteUrl}logo.svg` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],

  // Per-page Open Graph + canonical + hreflang alternates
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
    lineNumbers: true,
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
        sidebar: { '/wa/': sidebarEn() },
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
          message: 'Made with ❤️ using VitePress',
          copyright: '© 2025 REvil — Sharing knowledge, one note at a time',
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
        sidebar: { '/fa/wa/': sidebarFa() },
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
          message: 'ساخته شده با ❤️ و VitePress',
          copyright: '© 2025 REvil — Sharing knowledge, one note at a time',
        },
      },
    },
  },

  vite: {
    build: { chunkSizeWarningLimit: 1500 },
  },
});
