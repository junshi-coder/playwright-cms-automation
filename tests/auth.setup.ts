import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Nơi sẽ cất chiếc "Thẻ VIP" chứa Cookie đăng nhập
const authFile = 'playwright/.auth/user.json';

setup('Đăng nhập hệ thống CMS và lưu Session', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  // Thực hiện các bước đăng nhập như cũ
  await loginPage.goto();
  const password = process.env.CMS_PASSWORD || 'vietpro8327528';
  await loginPage.login('junshi', password); 
  await page.waitForLoadState('networkidle');

  // THẦN CHÚ: Lưu lại toàn bộ Cookie + LocalStorage vào file JSON
  await page.context().storageState({ path: authFile });
});