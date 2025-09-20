
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Nutria Brand Colors
				nutria: {
					green: 'hsl(var(--nutria-green))',
					orange: 'hsl(var(--nutria-orange))',
					purple: 'hsl(var(--nutria-purple))',
					gold: 'hsl(var(--nutria-gold))',
					platinum: 'hsl(var(--nutria-platinum))',
					'green-light': 'hsl(var(--nutria-green-light))',
					'orange-light': 'hsl(var(--nutria-orange-light))',
				},
			},
			backgroundImage: {
				'tech-gradient': 'linear-gradient(135deg, hsl(var(--nutria-green)) 0%, hsl(var(--nutria-orange)) 100%)',
				'hero-gradient': 'linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--nutria-green-light)) 50%, hsl(var(--nutria-orange-light)) 100%)',
				'card-gradient': 'linear-gradient(145deg, hsl(var(--card)) 0%, hsl(var(--muted)) 100%)',
				'nft-gold': 'linear-gradient(135deg, hsl(var(--nutria-gold)) 0%, #fbbf24 100%)',
				'nft-purple': 'linear-gradient(135deg, hsl(var(--nutria-purple)) 0%, #8b5cf6 100%)',
				'nft-platinum': 'linear-gradient(135deg, hsl(var(--nutria-platinum)) 0%, #d1d5db 100%)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'slide-in-right': {
					'0%': { opacity: '0', transform: 'translateX(30px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'pulse-glow': {
					'0%, 100%': { boxShadow: '0 0 20px hsl(var(--nutria-green))' },
					'50%': { boxShadow: '0 0 40px hsl(var(--nutria-orange))' }
				},
				'shimmer': {
					'0%': { backgroundPosition: '-200% 0' },
					'100%': { backgroundPosition: '200% 0' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.6s ease-out',
				'slide-in-right': 'slide-in-right 0.8s ease-out',
				'slide-up': 'slide-up 0.8s ease-out',
				'float': 'float 3s ease-in-out infinite',
				'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
				'shimmer': 'shimmer 2s linear infinite'
			},
			fontSize: {
				'hero': 'clamp(2.5rem, 5vw, 4rem)',
				'section': 'clamp(1.5rem, 3vw, 2.5rem)'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
