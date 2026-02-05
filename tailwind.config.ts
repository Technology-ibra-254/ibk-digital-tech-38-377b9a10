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
			fontFamily: {
				sans: ['Poppins', 'Nunito Sans', 'sans-serif'],
				poppins: ['Poppins', 'sans-serif'],
				nunito: ['Nunito Sans', 'sans-serif'],
			},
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
				lg: '0px',
				md: '0px',
				sm: '0px'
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
				'water-drop': {
					'0%': { 
						transform: 'translateY(0) scaleY(1)',
						opacity: '0.8'
					},
					'70%': { 
						transform: 'translateY(100vh) scaleY(1.3)',
						opacity: '0.6'
					},
					'100%': { 
						transform: 'translateY(100vh) scaleY(0.5)',
						opacity: '0'
					}
				},
				'water-stream': {
					'0%': { 
						transform: 'translateY(-100%) scaleY(0)',
						opacity: '0'
					},
					'20%': { 
						opacity: '0.6'
					},
					'50%': { 
						transform: 'translateY(0) scaleY(1)',
						opacity: '0.4'
					},
					'100%': { 
						transform: 'translateY(100%) scaleY(0.5)',
						opacity: '0'
					}
				},
				'water-splash': {
					'0%': { 
						transform: 'scale(0) translateY(0)',
						opacity: '0'
					},
					'50%': { 
						transform: 'scale(1.5) translateY(-10px)',
						opacity: '0.6'
					},
					'100%': { 
						transform: 'scale(2) translateY(-20px)',
						opacity: '0'
					}
				},
				'water-wave': {
					'0%': { 
						transform: 'translateY(100%)',
						opacity: '0'
					},
					'30%': { 
						transform: 'translateY(0)',
						opacity: '0.5'
					},
					'100%': { 
						transform: 'translateY(0)',
						opacity: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'float': 'float 3s ease-in-out infinite',
				'glow': 'glow 2s ease-in-out infinite',
				'slide-in': 'slide-in 0.6s ease-out',
				'fade-in': 'fade-in 0.5s ease-out',
				'water-drop': 'water-drop 1.5s ease-in forwards',
				'water-stream': 'water-stream 2s ease-out forwards',
				'water-splash': 'water-splash 0.8s ease-out forwards',
				'water-wave': 'water-wave 2.5s ease-out forwards'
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
