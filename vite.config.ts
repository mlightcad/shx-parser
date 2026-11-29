import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'shx-parser',
      formats: ['es', 'cjs', 'umd'], // ES modules, CommonJS, and UMD
      // Use a real .cjs extension for the CommonJS bundle so that Node.js
      // parses it as CommonJS even though package.json sets "type": "module"
      fileName: (format) => (format === 'cjs' ? 'index.cjs' : `index.${format}.js`)
    },
    sourcemap: true,
    rollupOptions: {
      external: [], // Add external dependencies here if any
      output: {
        globals: {} // Add global variable names for external dependencies if any
      }
    }
  },
  server: {
    open: '/examples/index.html', // Automatically open the viewer
    port: 3000
  }
}); 