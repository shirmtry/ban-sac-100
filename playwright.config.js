import { defineConfig,devices } from '@playwright/test';
export default defineConfig({
  testDir:'./tests',fullyParallel:false,workers:1,timeout:45000,
  use:{baseURL:process.env.SITE_URL||'http://127.0.0.1:5173',headless:true,launchOptions:{args:['--use-angle=swiftshader','--enable-webgl']}},
  projects:[{name:'chromium',use:{...devices['Desktop Chrome'],viewport:{width:1440,height:1000}}}],
  reporter:'list',
});
