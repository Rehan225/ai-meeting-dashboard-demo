import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || 'https://ai-meeting-dashboard-demo.vercel.app',
    supportFile: false,
    video: false,
  },
});
