// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app/wrappers';

export default defineConfig(() => {
  return {
    boot: ['fonts', 'reveal', 'theme'],
    css: ['app.scss'],
    extras: ['material-icons'],

    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node20',
      },
      typescript: { strict: true, vueShim: true },
      // GitHub Pages sert le site sous /Pulmo-Guard/ (nom du dépôt, sensible à la casse)
      publicPath:
        process.env.PUBLIC_PATH ??
        (process.env.NODE_ENV === 'production' ? '/Pulmo-Guard/' : '/'),
      vueRouterMode: 'hash',
      vitePlugins: [
        [
          'vite-plugin-checker',
          {
            vueTsc: true,
            eslint: {
              lintCommand: 'eslint -c ./eslint.config.js "./src*/**/*.{ts,js,mjs,cjs,vue}"',
              useFlatConfig: true,
            },
          },
          { server: false },
        ],
      ],
    },

    devServer: { port: 5021, open: false },

    framework: {
      config: {
        // Thème clair par défaut, sombre si le visiteur l'a choisi (boot/theme.ts)
        dark: false,
        brand: {
          primary: '#134074',
          secondary: '#3a9679',
          accent: '#8da9c4',
          dark: '#0b2545',
          positive: '#3a9679',
          negative: '#d63447',
          warning: '#f0962a',
          info: '#8da9c4',
        },
      },
      plugins: ['Notify', 'Dialog'],
    },

    animations: [],
  };
});
