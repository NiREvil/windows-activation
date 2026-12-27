import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { useRoute, inBrowser } from 'vitepress';
import { nextTick, watch } from 'vue';

import imageViewer from 'vitepress-plugin-image-viewer';
import vImageViewer from 'vitepress-plugin-image-viewer/lib/vImageViewer.vue';
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client';

import Layout from './Layout.vue';
import LatestPosts from './components/LatestPosts.vue';

import 'viewerjs/dist/viewer.min.css';
import 'video.js/dist/video-js.css';
import './fonts.css';
import './vars.css';
import './styles.css';

/**
 * video.js only auto-initialises `data-setup` players on the very first page
 * load. On client-side navigation the new <video> tags would stay plain, so we
 * (re)initialise every player after each route change and dispose old ones.
 */
async function setupVideoPlayers() {
  if (!inBrowser) return;
  const { default: videojs } = await import('video.js');
  await nextTick();
  for (const player of Object.values(videojs.getPlayers())) {
    if (player && !document.body.contains(player.el())) player.dispose();
  }
  document.querySelectorAll<HTMLVideoElement>('video.video-js').forEach(el => {
    // already-initialised players are wrapped in a div and lose this selector
    el.removeAttribute('data-setup');
    videojs(el, { fluid: true, preload: 'metadata', playbackRates: [0.75, 1, 1.25, 1.5, 2] });
  });
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('vImageViewer', vImageViewer);
    app.component('LatestPosts', LatestPosts);
    enhanceAppWithTabs(app);
  },
  setup() {
    const route = useRoute();
    imageViewer(route);
    if (inBrowser) {
      watch(() => route.path, setupVideoPlayers, { immediate: true });
    }
  },
} satisfies Theme;
