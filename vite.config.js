import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Put the script and styles inside index.html, so dist/index.html opens by double-click.
const singleFile = {
  name: 'single-file',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const html = bundle['index.html'];
    for (const [name, file] of Object.entries(bundle)) {
      const isJs = name.endsWith('.js');
      if (!isJs && !name.endsWith('.css')) continue;
      const code = (isJs ? file.code : String(file.source)).replace(/<\/(script|style)/gi, '<\\/$1');
      const tag = isJs ? /<script[^>]*src="[^"]*"[^>]*><\/script>/ : /<link[^>]*rel="stylesheet"[^>]*>/;
      html.source = html.source.replace(tag, () => (isJs ? `<script type="module">${code}</script>` : `<style>${code}</style>`));
      delete bundle[name];
    }
  },
};

export default defineConfig({
  base: './',
  plugins: [svelte(), singleFile],
  build: { assetsInlineLimit: 1_000_000 },
});
