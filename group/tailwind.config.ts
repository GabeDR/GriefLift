import sharedConfig from '@a33/tailwind-config'
import type { Config } from 'tailwindcss'

const config: Pick<Config, 'prefix' | 'presets' | 'content' | 'theme'> = {
	content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './mdx-components.tsx'],
	presets: [sharedConfig],
	theme: {
		extend: {
			colors: {
				'navy-blue': '#001D6A',
				'cornflower-blue': '#3766C0',
				'light-periwinkle': '#DBE4F5',
				'pale-green': '#DCEDCF',
				'dark-green': '#064A25',
				'linen': '#FFF3EA',
				'light-coral': '#FCC5A0',
			},
			animation: {
				shine: "shine var(--duration) infinite linear",
			},
			keyframes: {
				shine: {
					"0%": {
						"background-position": "0% 0%",
					},
					"50%": {
						"background-position": "100% 100%",
					},
					to: {
						"background-position": "0% 0%",
					},
				},
			},
		},
	},
}

export default config
