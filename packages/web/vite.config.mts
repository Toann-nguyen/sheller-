import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [
    react({
      babel: {
        parserOpts: {
          plugins: ['decorators-legacy', 'classProperties'],
        },
      },
    }),
    tsconfigPaths(),
    // ckeditor5({ theme: require.resolve('@ckeditor/ckeditor5-theme-lark') })
  ],
  server: {
    host: true, // Here
    strictPort: false,
    port: 3004,
  },
  resolve: {
    alias: [
      {
        // this is required for the SCSS modules
        find: /^~(.*)$/,
        replacement: '$1',
      },
      {
        find: './runtimeConfig',
        replacement: './runtimeConfig.browser',
      },
    ],
  },
  define: {
    _global: {},
  },
  optimizeDeps: {
    include: ['esm-dep > cjs-dep', 'react', 'react-dom', 'react-router-dom', 'mobx', 'mobx-react'],
    exclude: [],
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // xóa console.log
        drop_debugger: true,
        pure_funcs: ['console.info', 'console.debug', 'console.warn'],
      },
    },

    // ✅ Thêm: warn khi chunk > 500KB
    chunkSizeWarningLimit: 800,

    rollupOptions: {
      output: {
        // ✅ Chiến lược phân tách bundle chuyên sâu (Granular Chunking)
        manualChunks(id) {
          // 1. Core Frameworks (Load ngay lập tức)
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router-dom/')
          ) {
            return 'vendor-core';
          }
          if (id.includes('node_modules/mobx') || id.includes('node_modules/mobx-react')) {
            return 'vendor-mobx';
          }

          // 2. UI Libraries (Nặng, tách riêng để load sau)
          if (id.includes('node_modules/antd') || id.includes('node_modules/@ant-design')) {
            return 'ui-antd';
          }
          if (id.includes('node_modules/devextreme')) {
            return 'ui-devextreme';
          }
          if (id.includes('node_modules/emoji-picker-react')) {
            return 'feat-emoji';
          }
          if (id.includes('node_modules/swiper')) {
            return 'feat-swiper';
          }

          // 3. Heavy Feature Libraries (Chỉ load khi vào trang nghiệp vụ)
          if (id.includes('node_modules/leaflet')) {
            return 'feat-map-leaflet';
          }
          if (id.includes('node_modules/google-map-react')) {
            return 'feat-map-google';
          }
          if (id.includes('node_modules/exceljs') || id.includes('node_modules/read-excel-file')) {
            return 'feat-excel';
          }
          if (
            id.includes('node_modules/jspdf') ||
            id.includes('node_modules/html2pdf.js') ||
            id.includes('node_modules/@react-pdf/renderer')
          ) {
            return 'feat-pdf';
          }
          if (id.includes('node_modules/sip.js')) {
            return 'feat-voip-sip';
          }
          if (id.includes('node_modules/socket.io-client')) {
            return 'feat-socket';
          }
          if (id.includes('node_modules/chart.js') || id.includes('node_modules/react-chartjs-2')) {
            return 'feat-charts';
          }

          // 4. Utility Libraries (Nặng)
          if (id.includes('node_modules/moment')) {
            return 'util-moment';
          }
          if (id.includes('node_modules/dayjs')) {
            return 'util-dayjs';
          }
          if (id.includes('node_modules/lodash')) {
            return 'util-lodash';
          }
          if (id.includes('node_modules/date-fns')) {
            return 'util-date-fns';
          }
          if (id.includes('node_modules/cldr-data')) {
            return 'util-cldr';
          }

          // 5. Fallback cho các node_modules khác
          if (id.includes('node_modules/')) {
            return 'vendor-others';
          }

          // 6. Tách theo module nghiệp vụ (src/modules)
          const moduleMatch = id.match(/src\/modules\/([^/]+)/);
          if (moduleMatch) {
            return `mod-${moduleMatch[1]}`;
          }
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
  },
});
