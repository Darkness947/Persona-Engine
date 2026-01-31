/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Neon Persona Colors
                neon: {
                    cyan: '#00FFFF',
                    magenta: '#FF00FF',
                    lime: '#39FF14',
                    orange: '#FF6B00',
                    purple: '#9D00FF',
                    pink: '#FF1493',
                    blue: '#00BFFF',
                    yellow: '#FFE600',
                },
                // Persona-specific palettes
                developer: {
                    primary: '#00FFFF',
                    secondary: '#0A2540',
                    accent: '#39FF14',
                    bg: '#0D1117',
                    surface: '#161B22',
                    text: '#E6EDF3',
                },
                gamer: {
                    primary: '#FF00FF',
                    secondary: '#1A0A2E',
                    accent: '#FFE600',
                    bg: '#0F0F1A',
                    surface: '#1A1A2E',
                    text: '#FFFFFF',
                },
                creative: {
                    primary: '#FF6B00',
                    secondary: '#2D1B00',
                    accent: '#FF1493',
                    bg: '#1A0F0A',
                    surface: '#2D1F1A',
                    text: '#FFF5EB',
                },
                analyst: {
                    primary: '#00BFFF',
                    secondary: '#0A1A2D',
                    accent: '#9D00FF',
                    bg: '#0A0F1A',
                    surface: '#141D2B',
                    text: '#E0F0FF',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                arabic: ['Tajawal', 'Arial', 'sans-serif'],
                mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
            },
            animation: {
                'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
                'neon-flicker': 'neon-flicker 1.5s infinite alternate',
                'slide-up': 'slide-up 0.5s ease-out',
                'fade-in': 'fade-in 0.3s ease-out',
                'scale-in': 'scale-in 0.3s ease-out',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                'glow-pulse': {
                    '0%, 100%': {
                        boxShadow: '0 0 5px var(--glow-color), 0 0 10px var(--glow-color), 0 0 20px var(--glow-color)'
                    },
                    '50%': {
                        boxShadow: '0 0 10px var(--glow-color), 0 0 20px var(--glow-color), 0 0 40px var(--glow-color)'
                    },
                },
                'neon-flicker': {
                    '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': {
                        opacity: '1',
                        textShadow: '0 0 5px var(--glow-color), 0 0 10px var(--glow-color), 0 0 20px var(--glow-color)',
                    },
                    '20%, 24%, 55%': {
                        opacity: '0.8',
                        textShadow: 'none',
                    },
                },
                'slide-up': {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                'fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                'scale-in': {
                    '0%': { transform: 'scale(0.9)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                'float': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            boxShadow: {
                'neon': '0 0 5px var(--glow-color), 0 0 10px var(--glow-color), 0 0 20px var(--glow-color)',
                'neon-lg': '0 0 10px var(--glow-color), 0 0 20px var(--glow-color), 0 0 40px var(--glow-color)',
                'neon-xl': '0 0 20px var(--glow-color), 0 0 40px var(--glow-color), 0 0 80px var(--glow-color)',
            },
            backdropBlur: {
                'xs': '2px',
            },
        },
    },
    plugins: [],
}
