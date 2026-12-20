import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-cloudflare';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter({
        routes: {
          include: ['/*'],
          exclude: ['<all>']
        }
      }),
    }),
    tailwindcss()
  ],
  resolve : {
    alias: {
      '$lib': '/src/lib'
    }
  }
});
