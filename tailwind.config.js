/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // "Tactical Holistic" Palette
                'nlc-orange': '#ea580c', // Burnt Clay / Accent
                'nlc-green': '#10b981',  // Merriweather Green / Recovery
                'nlc-blue': '#3b82f6',   // Precision
                'nlc-dark': '#0a0a0a',   // Graphite Grey
                'nlc-card': '#171717',   // Oswald Grey / UI Elements
                'nlc-border': '#262626', // Schematic lines
                'nlc-text-muted': '#a3a3a3',
            },
            fontFamily: {
                // Oswald for headers (Technical/Industrial)
                sans: ['Oswald', 'sans-serif'],
                // Merriweather for body (Academic/Manual)
                serif: ['Merriweather', 'serif'],
            }
        },
    },
    plugins: [],
}
