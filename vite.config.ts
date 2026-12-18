import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
			csp: {
				directives: {
					'default-src': ['self'],
					// Plausible-Analytics: script and events via p.jonasparnow.com
					'script-src': ['self', 'https://p.jonasparnow.com'],
					'connect-src': ['self', 'https://p.jonasparnow.com']
				}
			},
			// Inline all CSS so the page arrives in a single round trip
			inlineStyleThreshold: Infinity,
			version: {
				name: process.env.npm_package_version
			}
		}),
		tailwindcss()
	]
});
