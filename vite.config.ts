import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      proxy: {
        '/airkorea': {
          target: 'https://apis.data.go.kr',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/airkorea/, ''),
        },
        '/ow': {
          target: 'https://api.openweathermap.org',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/ow/, ''),
        },
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            charts: ['recharts'],
          },
        },
      },
    },
    define: {
      __DATA_PORTAL_KEY__: JSON.stringify(env.DATA_PORTAL_KEY || process.env.DATA_PORTAL_KEY || ''),
      __OPENWEATHER_KEY__: JSON.stringify(env.OPENWEATHER_KEY || process.env.OPENWEATHER_KEY || ''),
    },
  }
})
