/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#D2691E', // Chocolate
                secondary: '#F4A460', // Sandy Brown
                accent: '#8B4513', // Saddle Brown
                background: '#FFF8DC', // Cornsilk
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Merriweather', 'serif'],
            },
        },
    },
    plugins: [],
}
