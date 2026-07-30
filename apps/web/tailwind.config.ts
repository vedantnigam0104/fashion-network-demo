/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    '../../packages/ui/**/*.{ts,tsx}', // if you share components
  ],
  theme: {
  	extend: {
  		screens: {
  			xs: '476px',
  			sm: '641px',
  			md: '769px',
  			lg: '1025px',
  			xl: '1281px',
  			'2xl': '1537px',
  			'3xl': '1921px'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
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
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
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
  			},
  			'primary-red': 'var(--primary-red)',
  			'primary-white': 'var(--primary-white)',
  			'gray-bg': '#e4e6eb',
  			'gray-text': '#999999'
  		},
  		fontFamily: {
  			helveticaNeue: [
  				'HelveticaNeueMediumExt',
  				'sans-serif'
  			],
  			sans: [
  				'Inter',
  				'sans-serif'
  			]
  		},
  		typography: {
  			DEFAULT: {
  				css: {
  					'code::before': {
  						content: ''
  					},
  					'code::after': {
  						content: ''
  					},
  					code: {
  						background: '#f3f3f3',
  						wordWrap: 'break-word',
  						padding: '.1rem .2rem',
  						borderRadius: '.2rem'
  					}
  				}
  			}
  		}
  	}
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require('tailwindcss-animate'), require('tailwind-scrollbar'), require("@tailwindcss/typography")],
};
