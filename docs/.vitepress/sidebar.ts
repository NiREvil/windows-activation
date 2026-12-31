import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DefaultTheme } from 'vitepress';

// The sidebar builds itself from the docs folder. Drop a new .md file into
// docs/wa (or docs/fa/wa) with a bit of frontmatter and it shows up on the
// next build, no config edit needed:
//
//   sidebarTitle: 'Fix Powershell'   label in the sidebar (falls back to title:)
//   sidebarGroup: technical          guides | methods | technical | manual | downloads | support
//   sidebarOrder: 9                  position inside the group (optional)
//   sidebarHide: true                keep the page out of the sidebar
//
// Pages with no group, or a group that isn't listed, land in "More" so a
// typo never makes a page disappear silently.

type Lang = 'en' | 'fa';

const groups: Record<Lang, { key: string; text: string }[]> = {
  en: [
    { key: 'guides', text: 'Activation Guides' },
    { key: 'methods', text: 'Activation Methods' },
    { key: 'technical', text: 'Technical Details' },
    { key: 'manual', text: 'Manual Activation Guides' },
    { key: 'downloads', text: 'Downloads and Reference' },
    { key: 'support', text: 'Support' },
  ],
  fa: [
    { key: 'guides', text: 'راهنمای فعال‌سازی' },
    { key: 'methods', text: 'روش‌های فعال‌سازی' },
    { key: 'technical', text: 'جزئیات فنی' },
    { key: 'manual', text: 'راهنمای فعال‌سازی دستی' },
    { key: 'downloads', text: 'دانلودها و منابع' },
    { key: 'support', text: 'پشتیبانی' },
  ],
};

const more: Record<Lang, string> = { en: 'More', fa: 'بیشتر' };

const docsDir = join(dirname(fileURLToPath(import.meta.url)), '..');

interface Page {
  text: string;
  link: string;
  group: string;
  order: number;
}

// Only flat `key: value` lines are needed, so a small reader beats pulling
// in a YAML parser. Nested blocks (head:) are skipped by the ^ anchor.
function readFrontmatter(file: string): Record<string, string> {
  const raw = readFileSync(file, 'utf-8').replace(/\r\n/g, '\n');
  const block = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const out: Record<string, string> = {};
  for (const line of block.split('\n')) {
    const m = line.match(/^([A-Za-z][\w-]*):\s*(.*?)\s*$/);
    if (!m || !m[2]) continue;
    out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return out;
}

function readPages(folder: string, linkPrefix: string): Page[] {
  const dir = join(docsDir, folder);
  return readdirSync(dir)
    .filter(file => file.endsWith('.md'))
    .map(file => ({ file, fm: readFrontmatter(join(dir, file)) }))
    .filter(({ fm }) => fm.sidebarHide !== 'true')
    .map(({ file, fm }) => {
      const name = file.replace(/\.md$/, '');
      return {
        text: fm.sidebarTitle || fm.title || name,
        link: name === 'index' ? linkPrefix : `${linkPrefix}${name}`,
        group: fm.sidebarGroup ?? '',
        order: Number(fm.sidebarOrder) || Number.MAX_SAFE_INTEGER,
      };
    });
}

export function autoSidebar(lang: Lang): DefaultTheme.SidebarItem[] {
  const pages = lang === 'fa' ? readPages('fa/wa', '/fa/wa/') : readPages('wa', '/wa/');
  const known = new Set(groups[lang].map(g => g.key));
  const sections = [...groups[lang], { key: '', text: more[lang] }];

  return sections
    .map((section, i) => ({
      text: section.text,
      collapsed: i !== 0,
      items: pages
        .filter(p => (section.key ? p.group === section.key : !known.has(p.group)))
        .sort((a, b) => a.order - b.order || a.text.localeCompare(b.text, lang))
        .map(({ text, link }) => ({ text, link })),
    }))
    .filter(section => section.items.length > 0);
}
