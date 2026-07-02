import { defineConfig, devices } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'on-failure' }]],
  
  /* CẤU HÌNH GLOBAL CỦA BẠN NẰM Ở ĐÂY */
  use: {
    /* Đưa baseURL lên đây để áp dụng cho TOÀN BỘ dự án (cả setup và chromium) */
    baseURL: process.env.BASE_URL || 'https://dev.osglenfiddichglobel.club',

    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // Không cần baseURL ở đây nữa vì đã được kế thừa từ Global Use ở trên
        storageState: authFile,
      },
      dependencies: ['setup'], 
    },
  ],
});