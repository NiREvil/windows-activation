<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { nextTick, onMounted, onBeforeUnmount, provide, ref, computed } from 'vue';

const { isDark, lang, frontmatter } = useData();
const isFa = computed(() => lang.value.startsWith('fa'));

/* ------------------------------------------------------------------ */
/*  Circular reveal when toggling dark mode (View Transitions API)    */
/* ------------------------------------------------------------------ */
const enableTransitions = () =>
  typeof document !== 'undefined' &&
  'startViewTransition' in document &&
  window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

provide('toggle-appearance', async ({ clientX: x, clientY: y }: MouseEvent) => {
  if (!enableTransitions()) {
    isDark.value = !isDark.value;
    return;
  }
  const clipPath = [
    `circle(0px at ${x}px ${y}px)`,
    `circle(${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px at ${x}px ${y}px)`,
  ];
  // @ts-expect-error: not in every TS DOM lib yet
  await document.startViewTransition(async () => {
    isDark.value = !isDark.value;
    await nextTick();
  }).ready;
  document.documentElement.animate(
    { clipPath: isDark.value ? clipPath.reverse() : clipPath },
    {
      duration: 420,
      easing: 'cubic-bezier(.4,0,.2,1)',
      pseudoElement: `::view-transition-${isDark.value ? 'old' : 'new'}(root)`,
    },
  );
});

/* ------------------------------------------------------------------ */
/*  Reading progress + back-to-top                                    */
/* ------------------------------------------------------------------ */
const progress = ref(0);
const showTop = ref(false);
let raf = 0;

function onScroll() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const el = document.documentElement;
    const max = el.scrollHeight - el.clientHeight;
    progress.value = max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0;
    showTop.value = el.scrollTop > 600;
  });
}

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* spotlight that follows the cursor on home feature cards */
function onPointerMove(e: PointerEvent) {
  const card = (e.target as HTMLElement | null)?.closest?.('.VPFeature') as HTMLElement | null;
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  onScroll();
});
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('pointermove', onPointerMove);
});
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-top>
      <div
        v-if="frontmatter.layout !== 'home'"
        class="reading-progress"
        :style="{ transform: `scaleX(${progress / 100})` }"
        aria-hidden="true"
      />
    </template>

    <template #home-hero-before>
      <div class="hero-aurora" aria-hidden="true">
        <span class="blob blob-1" />
        <span class="blob blob-2" />
        <span class="blob blob-3" />
        <span class="grid-overlay" />
      </div>
    </template>

    <template #layout-bottom>
      <Transition name="fade-up">
        <button
          v-show="showTop"
          class="back-to-top"
          type="button"
          :aria-label="isFa ? 'بازگشت به بالا' : 'Back to top'"
          :title="isFa ? 'بازگشت به بالا' : 'Back to top'"
          @click="toTop"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 19V5M5 12l7-7 7 7"
            />
          </svg>
        </button>
      </Transition>
    </template>
  </DefaultTheme.Layout>
</template>

<style>
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}
::view-transition-old(root),
.dark::view-transition-new(root) {
  z-index: 1;
}
::view-transition-new(root),
.dark::view-transition-old(root) {
  z-index: 9999;
}
</style>
