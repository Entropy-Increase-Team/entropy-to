import { createReadStream, existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@vitejs/plugin-react';
import browserslistToEsbuild from 'browserslist-to-esbuild';
import { defineConfig, mergeConfig, type Plugin, type UserConfig } from 'vite';
import viteCompression from 'vite-plugin-compression';
import svgr from 'vite-plugin-svgr';

import { defaultConfig, manualChunks } from '../../vite.shared.config';

/**
 * Fonts of the appearance presets, served by the sign-in experience itself at `/fonts/<name>/`
 * (`selfHostedFontStylesheets` in `@logto/schemas`) instead of a third-party font CDN. Only the
 * variable `woff2` files are shipped; the stylesheets split them by unicode range, so a page only
 * downloads the glyphs it uses.
 */
const selfHostedFonts = new Set(['noto-sans-sc', 'inter', 'jetbrains-mono']);
const selfHostedFontFilePattern = /^(?:index\.css|files\/[\w.-]+\.woff2)$/;

const getFontPackageDirectory = (name: string) =>
  fileURLToPath(new URL(`node_modules/@fontsource-variable/${name}/`, import.meta.url));

const selfHostedFontsPlugin = (): Plugin => ({
  name: 'entropy-self-hosted-fonts',
  configureServer(server) {
    server.middlewares.use('/fonts', (request, response, next) => {
      const [name = '', ...rest] =
        (request.url ?? '').split('?')[0]?.replace(/^\//, '').split('/') ?? [];
      const relativePath = rest.join('/');
      const filePath = path.join(getFontPackageDirectory(name), relativePath);

      if (
        !selfHostedFonts.has(name) ||
        !selfHostedFontFilePattern.test(relativePath) ||
        !existsSync(filePath)
      ) {
        next();
        return;
      }

      response.setHeader('Content-Type', relativePath.endsWith('.css') ? 'text/css' : 'font/woff2');
      createReadStream(filePath).pipe(response);
    });
  },
  generateBundle() {
    for (const name of selfHostedFonts) {
      const directory = getFontPackageDirectory(name);
      const files = [
        'index.css',
        ...readdirSync(path.join(directory, 'files'))
          .filter((file) => file.endsWith('.woff2'))
          .map((file) => `files/${file}`),
      ];

      for (const file of files) {
        this.emitFile({
          type: 'asset',
          fileName: `fonts/${name}/${file}`,
          source: readFileSync(path.join(directory, file)),
        });
      }
    }
  },
});

const buildConfig = (mode: string): UserConfig => ({
  server: {
    port: 5001,
    hmr: {
      port: 6001,
    },
  },
  css: {
    modules: {
      generateScopedName:
        // Keep backward compatibility with the old CSS modules naming in production
        mode === 'development' ? '__[hash:base64:5]__[local]' : '[hash:base64:5]_[local]',
    },
  },
  plugins: [
    react(),
    svgr(),
    selfHostedFontsPlugin(),
    viteCompression({ disable: mode === 'development' }),
    viteCompression({ disable: mode === 'development', algorithm: 'brotliCompress' }),
  ],
  define: {
    // TODO: Remove this line after the experience package supports ESM unit test.
    // Replace all the process.env references with import.meta.env in the experience package then.
    // 'import.meta.env.DEV_FEATURES_ENABLED': JSON.stringify(process.env.DEV_FEATURES_ENABLED),

    // Experience package does not support ESM unit test yet, can not use import.meta.env
    // so we need to define the environment variables here.
    'process.env': {
      NODE_ENV: process.env.NODE_ENV,
      DEV_FEATURES_ENABLED: process.env.DEV_FEATURES_ENABLED,
    },
  },
  esbuild: {
    // Lower logical assignment across the bundle for older browsers.
    supported: { 'logical-assignment': false },
  },
  build: {
    // Keep explicit iOS and Safari floors: "last 2 versions" moves with caniuse-lite data, which
    // previously raised the target past Safari 16.4 and emitted syntax that blanks the sign-in
    // page on older iOS devices (e.g. class static blocks).
    // Consider using the esbuild target directly in the future.
    target: browserslistToEsbuild(
      '> 0.5%, last 2 versions, Firefox ESR, not dead, iOS >= 15, Safari >= 15'
    ),
    rollupOptions: {
      output: {
        // Tip: You can use `pnpx vite-bundle-visualizer` to analyze the bundle size
        manualChunks: (id, meta) => {
          if (/\/node_modules\/i18next[^/]*\//.test(id)) {
            return 'i18next';
          }

          // Keep the Cap widget in its own lazy-loaded chunk, as it's only needed when Cap is the
          // captcha provider and it registers a custom element once evaluated.
          if (id.includes('/node_modules/cap-widget/')) {
            return 'cap-widget';
          }

          // Keep the Friendly Captcha SDK in its own lazy-loaded chunk so other tenants don't download it.
          if (id.includes('/node_modules/@friendlycaptcha/sdk/')) {
            return 'friendly-captcha';
          }

          for (const largePackage of ['libphonenumber-js', 'core-js']) {
            if (id.includes(`/node_modules/${largePackage}/`)) {
              return largePackage;
            }
          }

          return manualChunks(id, meta);
        },
      },
    },
  },
});

export default defineConfig(({ mode }) => mergeConfig(defaultConfig, buildConfig(mode)));
