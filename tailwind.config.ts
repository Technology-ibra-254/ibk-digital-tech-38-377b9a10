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
			// Slightly smaller type scale than Tailwind's default, site-wide
			fontSize: {
				base: ['0.9375rem', { lineHeight: '1.5rem' }],
				lg: ['1rem', { lineHeight: '1.6rem' }],
				xl: ['1.125rem', { lineHeight: '1.6rem' }],
				'2xl': ['1.3rem', { lineHeight: '1.8rem' }],
				'3xl': ['1.55rem', { lineHeight: '2rem' }],
				'4xl': ['1.85rem', { lineHeight: '2.25rem' }],
				'5xl': ['2.4rem', { lineHeight: '1.1' }],
				'6xl': ['3rem', { lineHeight: '1.1' }],
				'7xl': ['3.6rem', { lineHeight: '1.05' }],
			},
			fontFamily: {
				sans: ['"Segoe UI"', 'Selawik', 'sans-serif'],
				poppins: ['Archivo', 'sans-serif'],
				nunito: ['Archivo', 'sans-serif'],
				space: ['"Space Grotesk"', 'sans-serif'],
				playfair: ['"Playfair Display"', 'serif'],
				bebas: ['"Bebas Neue"', 'sans-serif'],
				archivo: ['"Archivo Black"', 'sans-serif'],
				dmserif: ['"DM Serif Display"', 'serif'],
				syne: ['Syne', 'sans-serif'],
				outfit: ['Outfit', 'sans-serif'],
				mono: ['"JetBrains Mono"', 'monospace'],
				anton: ['Anton', 'sans-serif'],
				sora: ['Sora', 'sans-serif'],
				manrope: ['Archivo', 'sans-serif'],
				cormorant: ['"Cormorant Garamond"', 'serif'],
			},
			colors: {
				band: "hsl(var(--band))",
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
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				tech: {
					red: 'hsl(var(--tech-red))',
					yellow: 'hsl(var(--tech-yellow))',
					blue: 'hsl(var(--tech-blue))',
					navy: 'hsl(var(--tech-navy))',
					black: 'hsl(var(--tech-black))',
					white: 'hsl(var(--tech-white))',
					/* Legacy aliases */
					violet: 'hsl(var(--tech-violet))',
					accent: 'hsl(var(--tech-accent))',
					glow: 'hsl(var(--tech-glow))',
					orange: 'hsl(var(--tech-orange))'
				},
				'hero-background': 'hsl(var(--hero-background))'
			},
			backgroundImage: {
				'gradient-hero': 'var(--gradient-hero)',
				'gradient-primary': 'var(--gradient-primary)',
				'gradient-card': 'var(--gradient-card)',
				'gradient-glow': 'var(--gradient-glow)'
			},
			boxShadow: {
				'tech': 'var(--shadow-tech)',
				'glow': 'var(--shadow-glow)', 
				'card': 'var(--shadow-card)',
				'card-hover': 'var(--shadow-card-hover)',
				'elevated': 'var(--shadow-elevated)',
				'enhanced': '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 12px 24px -8px rgba(0, 0, 0, 0.2)',
				'enhanced-dark': '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 12px 24px -8px rgba(0, 0, 0, 0.3)'
			},
			transitionTimingFunction: {
				'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)'
			},
			borderRadius: {
				lg: '12px',
				md: '8px',
				sm: '4px'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'glow': {
					'0%, 100%': { opacity: '0.5' },
					'50%': { opacity: '1' }
				},
				'slide-in': {
					'0%': { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-in': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' }
				},
				'scroll-left': {
					'0%': { transform: 'translateX(0)' },
					'100%': { transform: 'translateX(-50%)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'float': 'float 3s ease-in-out infinite',
				'glow': 'glow 2s ease-in-out infinite',
				'slide-in': 'slide-in 0.6s ease-out',
				'fade-in': 'fade-in 0.5s ease-out',
				'scroll-left': 'scroll-left 30s linear infinite'
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		function ({ addUtilities }: any) {
			const newUtilities = {
				'.perspective-1000': {
					perspective: '1000px'
				},
				'.transform-style-preserve-3d': {
					'transform-style': 'preserve-3d'
				},
				'.backface-hidden': {
					'backface-visibility': 'hidden'
				},
				'.rotate-y-180': {
					transform: 'rotateY(180deg)'
				}
			}
			addUtilities(newUtilities)
		}
	],
} satisfies Config;
