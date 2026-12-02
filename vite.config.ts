import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ensures assets load reliably on GitHub Pages (user.github.io/repo/) and static hosts.
export default defineConfig({
  plugins: [react()],
  base: './',
});
