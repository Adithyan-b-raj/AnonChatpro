#!/usr/bin/env node

import { build } from 'vite';
import { build as esbuildBuild } from 'esbuild';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('Building frontend for Railway...');

// Build frontend using production vite config
await build({
  plugins: [
    (await import('@vitejs/plugin-react')).default()
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client", "src"),
      "@shared": path.resolve(__dirname, "shared"),
      "@assets": path.resolve(__dirname, "attached_assets"),
    },
  },
  root: path.resolve(__dirname, "client"),
  build: {
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
  },
});

console.log('Building backend for Railway...');

// Build backend
await esbuildBuild({
  entryPoints: ['server/index.ts'],
  platform: 'node',
  packages: 'external',
  bundle: true,
  format: 'esm',
  outdir: 'dist',
});

console.log('Railway build completed successfully!');