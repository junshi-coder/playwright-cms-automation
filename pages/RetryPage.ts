import { Page, Locator } from '@playwright/test';

export class RetryPage {
    readonly page: Page;
    readonly startTimeInput: Locator;
    readonly priorityInput: Locator;
    readonly retryTimeInput: Locator;
    readonly saveButton: Locator;
    
    readonly activeToggle: Locator;
    readonly activeLabel: Locator;
    readonly inactiveLabel: Locator;

    constructor(page: Page) {
        this.page = page;
        this.startTimeInput = page.locator('input[type="datetime-local"]').first();
        this.priorityInput = page.locator('input[type="number"]').nth(0); 
        this.retryTimeInput = page.locator('input[type="number"]').nth(1); 
        this.saveButton = page.getByRole('button', { name: 'Save Changes' });
        
        // Công tắc chuẩn mực
        this.activeToggle = page.getByRole('switch'); 
        
        // Bắt chính xác nhãn Xanh và Đỏ dựa vào text tuyệt đối (exact: true)
        this.activeLabel = page.getByText('Active', { exact: true });
        this.inactiveLabel = page.getByText('Inactive', { exact: true });
    }

    // ... (Các hàm fill dữ liệu và click giữ nguyên) ...
    async fillStartTime(dateString: string) { await this.startTimeInput.fill(dateString); }
    async fillPriority(priorityNumber: string) { await this.priorityInput.fill(priorityNumber); }
    async fillRetryTime(seconds: string) { await this.retryTimeInput.fill(seconds); }
    async clickSaveChanges() { await this.saveButton.click(); }
    async toggleActiveSwitch() { await this.activeToggle.click(); }

    // Thay thế hàm getCurrentUTCTime() cũ bằng hàm này
    getFutureUTCTime(minutesToAdd: number = 2): string {
        const now = new Date();
        // Cộng thêm số phút vào thời gian hiện tại
        now.setMinutes(now.getMinutes() + minutesToAdd);
        return now.toISOString().slice(0, 16); // Vẫn giữ nguyên định dạng cho input
    }

    // THÊM MỚI: Hàm soi thuộc tính aria-checked cực kỳ chắc cú
    async isCurrentlyActive(): Promise<boolean> {
        const isChecked = await this.activeToggle.getAttribute('aria-checked');
        return isChecked === 'true'; // Trả về true nếu đang bật, false nếu đang tắt
    }
}