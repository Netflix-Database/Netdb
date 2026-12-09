import { resolve } from 'path';
import { defineConfig, loadEnv } from 'vite';

const PLACEHOLDERS = ['AUTH_DOMAIN', 'AUTH_CLIENT_ID', 'AUTH_ACCOUNT_API'];

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [
      {
        name: 'auth-placeholders',
        apply: 'serve',
        transformIndexHtml: (html) => PLACEHOLDERS.reduce((out, key) => out.replaceAll(`__${key}__`, env[key] ?? ''), html),
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: resolve('index.html'),
          profile: resolve('profile/index.html'),
          brand: resolve('brand/index.html'),
        },
      },
    },
  };
});
