/// <reference types="vitest/config" />

import { defineConfig } from 'vite'
import { webdriverio } from '@vitest/browser-webdriverio'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  test: {
    browser: {
      enabled: true,
      provider: webdriverio(),
      // https://vitest.dev/guide/browser/webdriverio
      instances: [
      { browser: 'chrome' },
      { browser: 'firefox' },
      { browser: 'edge' },
      { browser: 'safari' },
      ],
    },
  },
})
