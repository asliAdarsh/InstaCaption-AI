import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  const localModelUrl = env.VITE_LOCAL_MODEL_URL || 'http://localhost:1234'

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/lmstudio': {
          target: localModelUrl,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/lmstudio/, ''),
          secure: false,
        },
      },
    },
  }
})

