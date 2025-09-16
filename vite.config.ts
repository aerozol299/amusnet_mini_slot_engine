import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,           // ← включи глобалите (test, expect)
        environment: 'node',     // или 'jsdom', ако ще тестваш DOM
        include: ['src/**/*.test.ts'],
    },
})
