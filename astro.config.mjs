import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build
export default defineConfig({
    site: 'https://mufasa.example.com',
    vite: {
        plugins: [tailwindcss()],
    },
})
