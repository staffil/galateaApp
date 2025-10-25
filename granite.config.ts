import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'galatea-ai',
  brand: {
    displayName: '갈라테아 AI',
    primaryColor: '#3182F6',
    icon: "https://storage.googleapis.com/galatea-ai-img/Group%2097.png",
    bridgeColorMode: 'inverted',
  },
  web: {
    host: '192.168.3.223', // PC의 실제 IP
    port: 8000,
    // ⛔ Granite는 Node 명령만 직접 실행할 수 있음.
    // ⭕ 따라서 Django 서버는 따로 수동으로 실행하고,
    // Granite dev에서는 "빈 명령"을 줘야 함.
    commands: {
    dev: "",
    build: "vite build",
    },
  },
  permissions: [],
  outdir: 'dist',
});
