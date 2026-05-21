import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        luxury: {
          emerald: {
            50: "#f0f7f4",
            100: "#dbece4",
            200: "#b9d9cb",
            300: "#8cbea9",
            400: "#5fa085",
            500: "#428469",
            600: "#316952",
            700: "#285443",
            800: "#214336",
            900: "#11221c",
          },
          gold: {
            50: "#fbf8eb",
            100: "#f4ebb9",
            200: "#edde84",
            300: "#e3cb4e",
            400: "#d4af37",
            500: "#bc972b",
            600: "#997520",
            700: "#77561a",
            800: "#573d16",
            900: "#3b2811",
          },
          sand: {
            50: "#faf8f5",
            100: "#f3ede2",
            200: "#e6dac7",
            300: "#d4c1a5",
            400: "#bfa580",
            500: "#aa885e",
            600: "#937048",
            700: "#7b5a3a",
            800: "#64472f",
            900: "#463121",
          }
        },
        brand: {
          navy:      '#0D1B2A',
          cream:     '#F8F6F2',
          warmcream: '#EDE8DF',
          green:     '#4A7C59',
          teal:      '#2D7D8F',
          charcoal:  '#1C1C1E',
          grey:      '#6B6B6B',
          lightgrey: '#E8E5E0',
        },
        ingredient: {
          green:  '#EDF4EE',
          teal:   '#E6F4F6',
          peach:  '#FDF0EB',
          yellow: '#FDF8EC',
        },
        badge: {
          greenbg:  '#E8F5E9',
          greentext:'#2E7D32',
          tealbg:   '#E0F4F7',
          tealtext: '#1A6B78',
          peachbg:  '#FBE9E4',
          peachtext:'#C4522A',
        }
      },
      fontSize: {
        'display-xl': ['80px', { lineHeight: '1.0', letterSpacing: '-2px' }],
        'display-lg': ['64px', { lineHeight: '1.05', letterSpacing: '-1px' }],
        'display-md': ['48px', { lineHeight: '1.1' }],
        'display-sm': ['36px', { lineHeight: '1.15' }],
        'tag':        ['11px', { lineHeight: '1', letterSpacing: '3px' }],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        'pill': '100px',
        'card': '20px',
        'card-sm': '12px',
      },
      boxShadow: {
        'card':    '0 4px 40px rgba(0,0,0,0.06)',
        'card-hover': '0 12px 48px rgba(0,0,0,0.12)',
        'btn':     '0 4px 20px rgba(13,27,42,0.2)',
      },
      spacing: {
        '18': '4.5rem',
        '72': '18rem',
        '84': '21rem',
        '96': '24rem',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { transform: "translateY(20px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-up": "slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        'marquee': 'marquee 30s linear infinite',
        'fade-up': 'fadeUp 0.6s ease forwards',
      },
    },
  },
  plugins: [],
};
export default config;
