import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [vue()],
    server: {
      proxy: {
        // 공공데이터포털
        '/airkorea': {
          target: 'https://apis.data.go.kr',
          changeOrigin: true,
          rewrite: p => p.replace(/^\/airkorea/, '')
        },
        // (선택) OpenWeather
        '/ow': {
          target: 'https://api.openweathermap.org',
          changeOrigin: true,
          rewrite: p => p.replace(/^\/ow/, '')
        }
      }
    },
    define: {
      __DATA_PORTAL_KEY__: JSON.stringify(env.DATA_PORTAL_KEY || ''),
      __OPENWEATHER_KEY__: JSON.stringify(env.OPENWEATHER_KEY || '')
    }
  }
})
