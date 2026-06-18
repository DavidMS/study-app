import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
      react(),
  VitePWA({
      registerType: 'autoUpdate',
      manifest: {
          name: 'Study App',
          short_name: 'StudyApp',
          description: 'My personal study app',
          theme_color: '#ffffff',
          icons: [
              {
                  src: './assets/favicon.ico',
                  sizes: 'any',
                  type: 'image/ico',
              },
          ],
      },
  }),
  ],
})
