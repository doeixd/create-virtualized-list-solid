import { defineConfig } from 'vitest/config'
import solidPlugin from '@solidjs/vite-plugin'

export default defineConfig({
  plugins: [solidPlugin()],
  test: {
    environment: 'jsdom',
    // solid needs to be inline to work around
    // a resolution issue in vitest:
    server: {
      deps: {
        inline: [/solid-js/, /@solidjs/],
      },
    },
    // if you have few tests, try commenting one
    // or both out to improve performance:
    isolate: false,
  },
  resolve: {
    conditions: ['development', 'browser'],
  },
})