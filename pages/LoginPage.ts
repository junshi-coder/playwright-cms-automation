import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#username'); 
        
        // 2. Định vị ô Mật khẩu (Tôi đang dự đoán nó có id là password, bạn có thể soi lại để chắc chắn)
        this.passwordInput = page.locator('#password'); 
        
        // 3. Định vị nút Đăng nhập bằng chữ hiển thị trên nút
        this.loginButton = page.getByRole('button', { name: 'Đăng nhập' });
    }

    async goto() {
        // Thay link này bằng đường dẫn tới môi trường Dev của công ty bạn
        await this.page.goto('https://dev.osglenfiddichglobel.club/cms/user/login');
    }

    async login(user: string, pass: string) {
        await this.usernameInput.fill(user);
        await this.passwordInput.fill(pass);
        await this.loginButton.click();
    }
}