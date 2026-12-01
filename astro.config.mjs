// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
	site: 'https://trisatya.dev',
	integrations: [sitemap()],
	// Astro hashes every script and style it emits into a CSP <meta> tag, so
	// only this site's own code runs. frame-ancestors cannot live in a meta
	// tag; the host Nginx sends it as a header (nginx/trisatya.dev.conf).
	security: { csp: true },
	// Shiki colours code with inline style attributes, which the CSP blocks.
	// Prism uses classes instead; the token colours are in global.css.
	markdown: { syntaxHighlight: 'prism' },
	// Self-hosted at build time by Astro's fonts API (no request to Google at runtime).
	fonts: [
		{
			// one grotesk for everything; width and weight do the hierarchy
			provider: fontProviders.google(),
			name: 'Instrument Sans',
			cssVariable: '--font-display',
			weights: [400, 500, 600],
			styles: ['normal', 'italic'],
			fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'JetBrains Mono',
			cssVariable: '--font-mono',
			weights: [400, 500],
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
});
