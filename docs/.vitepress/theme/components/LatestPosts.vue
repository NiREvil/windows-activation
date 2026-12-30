<script setup lang="ts">
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { data } from '../../posts.data.js';

const props = withDefaults(defineProps<{ lang?: 'en' | 'fa' }>(), { lang: 'en' });

const strings = {
  en: {
    heading: 'Recently updated',
    all: 'All docs',
    allLink: '/wa/',
    min: (n: number) => `${n} min`,
    empty: 'Nothing here yet.',
  },
  fa: {
    heading: 'به‌روزرسانی‌های اخیر',
    all: 'همه‌ی مستندات',
    allLink: '/fa/wa/',
    min: (n: number) => `${n.toLocaleString('fa-IR')} دقیقه`,
    empty: 'فعلاً مطلبی نیست.',
  },
} as const;

const t = computed(() => strings[props.lang]);
const posts = computed(() => data[props.lang] ?? []);
const featured = computed(() => posts.value[0]);
const rest = computed(() => posts.value.slice(1));
</script>

<template>
  <section class="recent" :dir="lang === 'fa' ? 'rtl' : 'ltr'">
    <header class="recent-head">
      <h2>{{ t.heading }}</h2>
      <a :href="withBase(t.allLink)" class="recent-all">{{ t.all }}</a>
    </header>

    <p v-if="!featured" class="recent-empty">{{ t.empty }}</p>

    <div v-else class="recent-body">
      <a :href="withBase(featured.url)" class="featured">
        <span class="meta">
          <time :datetime="featured.isoDate">{{ featured.dateString }}</time>
          · {{ t.min(featured.minutes) }}
        </span>
        <h3>{{ featured.title }}</h3>
        <p v-if="featured.excerpt">{{ featured.excerpt }}</p>
      </a>

      <ol class="list">
        <li v-for="post in rest" :key="post.url">
          <a :href="withBase(post.url)">
            <span class="list-title">{{ post.title }}</span>
            <time class="meta" :datetime="post.isoDate">{{ post.dateString }}</time>
          </a>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.recent {
  max-width: 1152px;
  margin: 72px auto 24px;
  padding: 0 24px;
}

.recent-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 14px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.recent a {
  text-decoration: none;
}

.recent-head h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.recent-all {
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
}
.recent-all:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.recent-body {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 32px;
}

.meta {
  font-size: 13px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.featured {
  align-self: start;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 24px;
  border-radius: var(--wa-radius-lg);
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: inherit;
  transition: border-color 0.2s;
}
.featured:hover {
  border-color: var(--vp-c-border);
}
.featured h3 {
  margin: 0;
  font-size: 22px;
  line-height: 1.35;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.featured:hover h3 {
  color: var(--vp-c-brand-1);
}
.featured p {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.list li + li {
  border-top: 1px solid var(--vp-c-divider);
}
.list a {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  color: var(--vp-c-text-1);
}
.list-title {
  font-weight: 550;
  line-height: 1.5;
  transition: color 0.15s;
}
.list a:hover .list-title {
  color: var(--vp-c-brand-1);
}
.list .meta {
  flex: none;
}

.recent-empty {
  color: var(--vp-c-text-2);
}

[dir='rtl'] .featured p,
[dir='rtl'] .list-title {
  line-height: 1.9;
}

@media (max-width: 767px) {
  .recent {
    margin-top: 48px;
    padding: 0 16px;
  }
  .recent-body {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  .featured {
    padding: 20px;
  }
  .featured h3 {
    font-size: 19px;
  }
  .list a {
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }
}
</style>
