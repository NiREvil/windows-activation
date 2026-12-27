<script setup lang="ts">
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { data } from '../../posts.data.js';

const props = withDefaults(defineProps<{ lang?: 'en' | 'fa' }>(), { lang: 'en' });

const i18n = {
  en: {
    title: 'Latest Posts',
    subtitle: 'Freshly updated guides and fixes',
    read: 'Read more',
    minutes: (n: number) => `${n} min read`,
    empty: 'No posts available at the moment.',
  },
  fa: {
    title: 'مطالب اخیر',
    subtitle: 'تازه‌ترین راهنماها و راه‌حل‌ها',
    read: 'بیشتر بخوانید',
    minutes: (n: number) => `${n.toLocaleString('fa-IR')} دقیقه مطالعه`,
    empty: 'در حال حاضر هیچ مطلبی در دسترس نیست.',
  },
} as const;

const t = computed(() => i18n[props.lang]);
const posts = computed(() => data[props.lang] ?? []);
</script>

<template>
  <section class="latest-posts" :dir="lang === 'fa' ? 'rtl' : 'ltr'">
    <header class="lp-header">
      <h2 class="lp-title">{{ t.title }}</h2>
      <p class="lp-subtitle">{{ t.subtitle }}</p>
    </header>

    <div v-if="posts.length" class="lp-grid">
      <a
        v-for="(post, i) in posts"
        :key="post.url"
        :href="withBase(post.url)"
        class="lp-card"
        :style="{ '--i': i }"
      >
        <div class="lp-meta">
          <time :datetime="post.isoDate">{{ post.dateString }}</time>
          <span class="lp-dot" aria-hidden="true">•</span>
          <span>{{ t.minutes(post.minutes) }}</span>
        </div>
        <h3 class="lp-card-title">{{ post.title }}</h3>
        <p v-if="post.excerpt" class="lp-excerpt">{{ post.excerpt }}</p>
        <span class="lp-more">
          {{ t.read }}
          <svg class="lp-arrow" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5 12h14M13 6l6 6-6 6"
            />
          </svg>
        </span>
      </a>
    </div>

    <p v-else class="lp-empty">{{ t.empty }}</p>
  </section>
</template>

<style scoped>
.latest-posts {
  max-width: 1152px;
  margin: 4rem auto 2rem;
  padding: 0 24px;
}

.lp-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.lp-title {
  display: inline-block;
  margin: 0;
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  background: var(--fx-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  border: 0;
}

.lp-subtitle {
  margin: 0.5rem 0 0;
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
}

.lp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem;
}

.lp-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1.5rem;
  border-radius: 18px;
  background: var(--fx-card-bg);
  border: 1px solid var(--vp-c-divider);
  color: inherit;
  text-decoration: none !important;
  overflow: hidden;
  isolation: isolate;
  transition:
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 0.35s,
    box-shadow 0.35s;
  animation: lp-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--i) * 70ms);
}

/* gradient border glow on hover */
.lp-card::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  padding: 1px;
  background: var(--fx-gradient);
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.35s;
}

.lp-card:hover {
  transform: translateY(-6px);
  border-color: transparent;
  box-shadow: var(--fx-glow);
}

.lp-card:hover::before {
  opacity: 1;
}

.lp-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
}

.lp-card-title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.45;
  color: var(--vp-c-text-1);
  border: 0;
  padding: 0;
}

.lp-excerpt {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  line-height: 1.7;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.lp-more {
  margin-top: auto;
  padding-top: 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.lp-arrow {
  transition: transform 0.3s;
}

[dir='rtl'] .lp-arrow {
  transform: scaleX(-1);
}

.lp-card:hover .lp-arrow {
  transform: translateX(4px);
}

[dir='rtl'] .lp-card:hover .lp-arrow {
  transform: scaleX(-1) translateX(4px);
}

.lp-empty {
  text-align: center;
  color: var(--vp-c-text-2);
  padding: 3rem 0;
}

@keyframes lp-in {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (max-width: 640px) {
  .latest-posts {
    padding: 0 16px;
  }
  .lp-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp-card {
    animation: none;
    transition: none;
  }
}
</style>
