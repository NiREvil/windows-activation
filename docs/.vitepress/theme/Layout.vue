<script setup lang="ts">
import DefaultTheme from 'vitepress/theme-without-fonts';
import { useData } from 'vitepress';
import { computed, nextTick, onBeforeUnmount, onMounted, provide, ref } from 'vue';

const { isDark, lang, frontmatter } = useData();
const isFa = computed(() => lang.value.startsWith('fa'));
const topLabel = computed(() => (isFa.value ? 'بازگشت به بالا' : 'Back to top'));

// Theme switch: short circular reveal where supported, plain toggle otherwise.
provide('toggle-appearance', async ({ clientX: x, clientY: y }: MouseEvent) => {
  const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => { ready: Promise<void> } };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!doc.startViewTransition || reduce) {
    isDark.value = !isDark.value;
    return;
  }

  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const clip = [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`];

  await doc.startViewTransition(async () => {
    isDark.value = !isDark.value;
    await nextTick();
  }).ready;

  document.documentElement.animate(
    { clipPath: isDark.value ? clip.reverse() : clip },
    {
      duration: 300,
      easing: 'ease-out',
      pseudoElement: `::view-transition-${isDark.value ? 'old' : 'new'}(root)`,
    },
  );
});

const progress = ref(0);
const showTop = ref(false);
let frame = 0;

function onScroll() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    const max = scrollHeight - clientHeight;
    progress.value = max > 0 ? scrollTop / max : 0;
    showTop.value = scrollTop > 800;
  });
}

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-top>
      <div
        v-if="frontmatter.layout !== 'home'"
        class="reading-progress"
        :style="{ transform: `scaleX(${progress})` }"
        aria-hidden="true"
      />
    </template>

    <template #layout-bottom>
      <Transition name="fade">
        <button
          v-show="showTop"
          type="button"
          class="back-to-top"
          :aria-label="topLabel"
          :title="topLabel"
          @click="toTop"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M12 19V5M6 11l6-6 6 6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
