import { defineVixtConfig } from 'vixt'

export default defineVixtConfig({
  app: {
    css: ['@/style.css'],
  },
  typescript: {
    typeCheck: { vueTsc: true }
  }
})
