import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Kiem tra dang nhap CMS thanh cong', async ({ page }) => {
    // 1. Khởi tạo trang Login
    const loginPage = new LoginPage(page);

    // 2. Mở web
    await loginPage.goto();

    // 3. Thực hiện đăng nhập (Điền đúng user/pass của hệ thống vào đây)
    await loginPage.login('junshi', 'vietpro8327528');

    // 4. Dừng lại 5 giây để bạn tự tin nhìn bằng mắt thường xem web đã vào trong chưa
    await page.waitForTimeout(5000); 
});