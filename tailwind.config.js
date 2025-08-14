/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
  	extend: {
  		colors: {
  			// New sensual color palette
  			plum: {
  				50: '#faf7fa',
  				100: '#f4eef4',
  				200: '#e9dde9',
  				300: '#d9c2d9',
  				400: '#c49dc4',
  				500: '#a876a8',
  				600: '#8f5c8f',
  				700: '#6E3667', // Deep Plum - main brand color
  				800: '#5a2d55',
  				900: '#4a2547',
  			},
  			rose: {
  				50: '#fef7f7',
  				100: '#fdeaea',
  				200: '#FAD1D1', // Soft Rose - tenderness
  				300: '#f7b5b5',
  				400: '#f28e8e',
  				500: '#ea6565',
  				600: '#d64545',
  				700: '#b73737',
  				800: '#973333',
  				900: '#7c3030',
  			},
  			charcoal: {
  				50: '#f6f6f6',
  				100: '#e7e7e7',
  				200: '#d1d1d1',
  				300: '#b0b0b0',
  				400: '#888888',
  				500: '#6d6d6d',
  				600: '#5d5d5d',
  				700: '#4f4f4f',
  				800: '#454545',
  				900: '#2E2E2E', // Charcoal Gray - professionalism
  			},
  			ivory: '#FAF9F6', // Ivory White - cleanliness
  			coral: '#F96B6B', // Coral Red - CTA buttons
  			gold: '#D4AF37', // Gold - premium accent
  			primary: {
  				'50': '#faf7fa',
  				'100': '#f4eef4',
  				'200': '#e9dde9',
  				'300': '#d9c2d9',
  				'400': '#c49dc4',
  				'500': '#a876a8',
  				'600': '#8f5c8f',
  				'700': '#6E3667',
  				'800': '#5a2d55',
  				'900': '#4a2547',
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				'50': '#f8fafc',
  				'100': '#f1f5f9',
  				'200': '#e2e8f0',
  				'300': '#cbd5e1',
  				'400': '#94a3b8',
  				'500': '#64748b',
  				'600': '#475569',
  				'700': '#334155',
  				'800': '#1e293b',
  				'900': '#0f172a',
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		animation: {
  			float: 'float 6s ease-in-out infinite',
  			'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  			shine: 'shine 2s linear infinite',
  			glow: 'glow 2s ease-in-out infinite alternate',
  			'border-beam': 'border-beam 2s linear infinite'
  		},
  		keyframes: {
  			float: {
  				'0%, 100%': {
  					transform: 'translateY(0px)'
  				},
  				'50%': {
  					transform: 'translateY(-20px)'
  				}
  			},
  			shine: {
  				'0%': { transform: 'translateX(-100%)' },
  				'100%': { transform: 'translateX(100%)' }
  			},
  			glow: {
  				'0%': { boxShadow: '0 0 5px rgba(255,255,255,0.2), 0 0 10px rgba(255,255,255,0.2), 0 0 15px rgba(255,255,255,0.2)' },
  				'100%': { boxShadow: '0 0 10px rgba(255,255,255,0.4), 0 0 20px rgba(255,255,255,0.4), 0 0 30px rgba(255,255,255,0.4)' }
  			},
  			'border-beam': {
  				'0%': { 'offset-distance': '0%' },
  				'100%': { 'offset-distance': '100%' }
  			}
  		},
  		backgroundImage: {
  			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
  			'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
  			'shine-gradient': 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}