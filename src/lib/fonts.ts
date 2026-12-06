// Self-hosted fonts. Every family is loaded with next/font/local from woff2
// files committed under src/fonts/, so `next build` never contacts Google.
// The Google Fonts loader (next/font/google) downloads from
// fonts.googleapis.com at build time, and a slow or failed fetch broke CI,
// Lighthouse and the Pages deploy (FreeForCharity/FFC-IN-Footer_Only_Template#163).
// __tests__/lib/fonts.test.ts fails if that loader comes back.
//
// Files are the @fontsource 5.3.0 builds, each family with its SIL Open Font
// License in src/fonts/<family>/LICENSE. A family with a variable build loads
// ONE `<family>-<subset>-wght-<style>.woff2` covering a weight range (the same
// single file the Google loader served); the others load one file per weight.
// Export names, CSS variable names, weights and preload settings are the same
// as the Google version, so no page or style edits are needed.
//
// next/font/local requires literal options at module scope, which is why each
// family is spelled out rather than built by a helper.
import localFont from 'next/font/local'

export const playfairDisplay = localFont({
  src: [
    {
      path: '../fonts/playfair-display/playfair-display-latin-wght-normal.woff2',
      weight: '400 900',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-playfair-display',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

export const openSans = localFont({
  src: [
    {
      path: '../fonts/open-sans/open-sans-latin-wght-normal.woff2',
      weight: '300 800',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-open-sans',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const notoNaskhArabic = localFont({
  src: [
    {
      path: '../fonts/noto-naskh-arabic/noto-naskh-arabic-arabic-wght-normal.woff2',
      weight: '400 700',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-noto-naskh',
  preload: false,
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const lato = localFont({
  src: [
    { path: '../fonts/lato/lato-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/lato/lato-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-lato',
  preload: false,
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const faustina = localFont({
  src: [
    {
      path: '../fonts/faustina/faustina-latin-wght-normal.woff2',
      weight: '300 800',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-faustina',
  preload: false,
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})
