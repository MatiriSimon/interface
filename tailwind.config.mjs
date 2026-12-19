import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
	theme: {
		extend: {
			colors: {
				cyan: {
					50: '#efffed',
					100: '#dcffcf',
					200: '#baff9a',
					300: '#91ff57',
					400: '#39ff14',
					500: '#39ff14',
					600: '#2bd000',
					700: '#229d00',
					800: '#197300',
					900: '#104900',
					950: '#082600',
				},
				slate: {
					50: '#f5f8fa',
					100: '#e9f0f5',
					200: '#d1e0eb',
					300: '#a9c5d8',
					400: '#7fa2bf',
					500: '#5B7C99',
					600: '#49657f',
					700: '#385064',
					800: '#293b4b',
					900: '#1c2a36',
					950: '#111b23',
				},
			},
			fontFamily: {
				sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
			},
			boxShadow: {
				card: '0 20px 60px -35px rgb(91 124 153 / 0.35)',
			},
		},
	},
	plugins: [typography],
};
