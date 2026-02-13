/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                farm: {
                    green: '#2F855A',
                    brown: '#744210',
                    yellow: '#ECC94B',
                    light: '#F0FFF4'
                }
            }
        },
    },
    plugins: [],
}
