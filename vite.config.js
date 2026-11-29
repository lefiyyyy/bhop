import { defineConfig } from 'vite';

// Relative base so the build works from any folder (CrazyGames requires relative paths).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2019',
    chunkSizeWarningLimit: 1500,
    sourcemap: false,
  },
  server: { host: true, port: 5173 },
});
