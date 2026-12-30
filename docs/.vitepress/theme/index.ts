import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import { inBrowser, useRoute } from 'vitepress';
import { nextTick, watch } from 'vue';

import imageViewer from 'vitepress-plugin-image-viewer';
import vImageViewer from 'vitepress-plugin-image-viewer/lib/vImageViewer.vue';
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client';

import Layout from './Layout.vue';
import LatestPosts from './components/LatestPosts.vue';

import 'viewerjs/dist/viewer.min.css';
import './fonts.css';
import './vars.css';
import './styles.css';

// video.js only wires up `data-setup` players on a full page load, so players
// on pages reached through client-side navigation stayed as bare <video> tags.
// Load it lazily (only pages with videos pay for it) and init on every route.
async function initVideos() {
  await nextTick();
  const videos = document.querySelectorAll<HTMLVideoElement>('video.video-js');
  if (!videos.length) return;

  const [{ default: videojs }] = await Promise.all([
    import('video.js'),
    import('video.js/dist/video-js.css'),
  ]);

  for (const player of Object.values(videojs.getPlayers())) {
    if (player && !document.body.contains(player.el())) player.dispose();
  }
  videos.forEach(el => {
    el.removeAttribute('data-setup');
    videojs(el, { fluid: true, preload: 'metadata', playbackRates: [1, 1.25, 1.5, 2] });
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
    if (inBrowser) watch(() => route.path, initVideos, { immediate: true });
  },
} satisfies Theme;
