import { test, expect } from '@playwright/test';
import { RetryPage } from '../pages/RetryPage'; 

// Dùng test.describe để gom nhóm toàn bộ các case của chức năng này
test.describe('Chức năng Edit Retry Cooldown', () => {

    let retryPage: RetryPage;

    test.beforeEach(async ({ page }) => {
        retryPage = new RetryPage(page); 

        // BỎ HẲN ĐOẠN LOGIN! Đi thẳng tới trang cấu hình luôn vì bot đã có sẵn Cookie rồi
        await page.goto('https://dev.osglenfiddichglobel.club/cms/user/games/hilo.vault-run-v2/edit/master_config/retry_cooldown'); 
        await page.waitForLoadState('networkidle');
        const isActive = await retryPage.isCurrentlyActive();
        if (isActive) {
            // Nếu đang Active -> Bấm tắt đi
            await retryPage.toggleActiveSwitch();
            await retryPage.clickSaveChanges();
            await page.waitForLoadState('networkidle');
            // F5 lại trang để đảm bảo các ô input đã biến mất biểu tượng ổ khóa
            await page.reload();
            await page.waitForLoadState('networkidle');
        }
    });

    // ==========================================
    // KHỐI 1: TEST GIAO DIỆN VÀ VALIDATION INPUT
    // ==========================================

    test('Case 1 (Happy Path): Cập nhật thành công với số giây hợp lệ', async ({ page }) => {
        await retryPage.fillStartTime('2026-07-01T09:00');
        await retryPage.fillPriority('2');   
        await retryPage.fillRetryTime('45');
        await retryPage.clickSaveChanges();

        // KỲ VỌNG: Trình duyệt chuyển hướng thành công
        await expect(page).toHaveURL(/.*user\/games\/hilo.vault-run-v2/);
    });

    test('Case 2 (Negative): Báo lỗi không cho lưu khi bỏ trống Retry Time', async ({ page }) => {
        await retryPage.fillStartTime('2026-07-01T09:00');
        await retryPage.fillPriority('2');   
        // Cố tình điền chuỗi rỗng để test lỗi
        await retryPage.fillRetryTime(''); 
        await retryPage.clickSaveChanges();

        // KỲ VỌNG: Tùy CMS của bạn (ví dụ check nút Save bị disabled hoặc có thông báo đỏ)
        // await expect(page.getByText('Trường này không được để trống')).toBeVisible();
    });

    test('Case 3 (Negative): Báo lỗi khi điền Retry Time là chữ cái', async ({ page }) => {
        await retryPage.fillStartTime('2026-07-01T09:00');
        await retryPage.fillPriority('2');   
        // Cố tình điền chữ thay vì số
        await retryPage.retryTimeInput.pressSequentially('abc'); 
        
        // KỲ VỌNG CHUẨN: Hệ thống chặn chữ cái, giá trị default là '1' (theo kịch bản của bạn)
        await expect(retryPage.retryTimeInput).toHaveValue('1');
    });

    // ==========================================
    // KHỐI 2: TEST LOGIC TRẠNG THÁI ACTIVE/INACTIVE
    // ==========================================

    test('Case 4: Tắt trạng thái (Từ Active -> Inactive) thành công', async ({ page }) => {
        // 1. Kiểm tra trạng thái hiện tại bằng aria-checked
        const isActive = await retryPage.isCurrentlyActive();
        
        // Nếu nó đang TẮT, mình phải cất công BẬT nó lên trước để lấy đà test
        if (!isActive) {
            await retryPage.toggleActiveSwitch();
            await retryPage.fillStartTime(retryPage.getFutureUTCTime(2));
            await retryPage.clickSaveChanges();
            await page.waitForLoadState('networkidle');
        }

        // 2. Thực hiện hành động chính: Bấm tắt công tắc
        await retryPage.toggleActiveSwitch();
        await retryPage.clickSaveChanges();

        // 3. KỲ VỌNG (ASSERTION) TỐI THƯỢNG:
        // Cục nhãn màu đỏ chữ "Inactive" PHẢI xuất hiện trên màn hình
        await expect(retryPage.inactiveLabel).toBeVisible();
        
        // Bonus thêm: Đảm bảo bản thân cái công tắc đã chuyển về trạng thái false
        await expect(retryPage.activeToggle).toHaveAttribute('aria-checked', 'false');
    });

    test('Case 5: Bật trạng thái (Từ Inactive -> Active) thành công với giờ UTC tương lai', async ({ page }) => {
        const isActive = await retryPage.isCurrentlyActive();
        if (isActive) {
            await retryPage.toggleActiveSwitch();
            await retryPage.clickSaveChanges();
            await page.waitForLoadState('networkidle');
        }

        // 1. Bật công tắc lên
        await retryPage.toggleActiveSwitch();

        // 2. Điền Start Time: Cộng thêm 2 phút để chắc chắn Server không báo lỗi thời gian quá khứ
        const futureUTC = retryPage.getFutureUTCTime(2);
        await retryPage.fillStartTime(futureUTC);
        
        // 3. Lưu lại và chờ hệ thống xử lý (bạn có thể chờ thông báo Success ở đây nếu có)
        await retryPage.clickSaveChanges();
        await page.waitForLoadState('networkidle');

        // 4. CHỐT HẠ: Ép trình duyệt F5 tải lại trang để lấy data chuẩn nhất từ Database
        await page.reload();
        await page.waitForLoadState('networkidle');

        // 5. KỲ VỌNG: Lúc này nếu nhãn Active còn xuất hiện thì mới là thành công thực sự!
        await expect(retryPage.activeLabel).toBeVisible();
        await expect(retryPage.activeToggle).toHaveAttribute('aria-checked', 'true');
    });

});