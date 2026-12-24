import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Removes unreferenced files (old exported HTML/JS/CSS and unused thumbnails)
      // from dist/assets/aistudio so production deploys on Vercel stay small and clean.
      {
        name: 'prune-unused-aistudio-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distAssetsDir = path.resolve(import.meta.dirname, 'dist/assets/aistudio');
          if (!fs.existsSync(distAssetsDir)) {
            return;
          }
          const referenced = new Set<string>();
          const scanFile = (filePath: string) => {
            const content = fs.readFileSync(filePath, 'utf8');
            for (const match of content.matchAll(/\/assets\/aistudio\/([^"'`\s)]+)/g)) {
              referenced.add(match[1]);
            }
          };
          const scanDir = (dir: string) => {
            for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
              const fullPath = path.join(dir, entry.name);
              if (entry.isDirectory()) {
                scanDir(fullPath);
              } else if (/\.(ts|tsx|js|jsx|html|css)$/.test(entry.name)) {
                scanFile(fullPath);
              }
            }
          };
          scanDir(path.resolve(import.meta.dirname, 'src'));
          const indexPath = path.resolve(import.meta.dirname, 'index.html');
          if (fs.existsSync(indexPath)) {
            scanFile(indexPath);
          }
          for (const file of fs.readdirSync(distAssetsDir)) {
            if (!referenced.has(file)) {
              fs.rmSync(path.join(distAssetsDir, file), {force: true, recursive: true});
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
