import { Page, Locator, expect } from '@playwright/test';

export class EventPage {
    readonly page: Page;
    readonly createNewButton: Locator;
    readonly eventNameInput: Locator;
    readonly saveButton: Locator;
    readonly successToastMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        // Các Locator giả định cho luồng Tạo mới
        this.createNewButton = page.locator('button:has-text("Create Event")');
        this.eventNameInput = page.locator('input[name="eventName"]'); 
        this.saveButton = page.locator('button:has-text("Save")');
        
        // Locator để bắt thông báo tạo thành công góc màn hình
        this.successToastMessage = page.locator('.toast-success'); 
    }

    async clickCreateNewEvent() {
        await this.createNewButton.click();
    }

    async fillEventDetails(name: string) {
        await this.eventNameInput.fill(name);
        // Sau này bạn có thể bổ sung thêm việc chọn Ngày, tải Ảnh lên vào hàm này
    }

    async saveEvent() {
        await this.saveButton.click();
    }

    async verifyEventCreatedSuccessfully() {
        // Chờ và kiểm tra thông báo thành công hiện ra
        await expect(this.successToastMessage).toBeVisible();
    }
}