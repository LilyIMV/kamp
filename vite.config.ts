import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' zodat de build op elke map of subpad van een website werkt.
export default defineConfig({ base: './', plugins: [react()] })
