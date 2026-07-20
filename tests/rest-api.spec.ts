import { test, expect } from '@playwright/test';

// Khai báo một hằng số chứa đường link API của hệ thống (Thay bằng link thật của dự án bạn)
const WS_URL = 'wss://api.dev.osglenfiddichglobel.club/ws-endpoint';

// Gom nhóm các test case lại cho gọn gàng (Giống như tạo một thư mục ảo chứa các test API)
test.describe('Bộ Test API rest cho CMS', () => {

    test('TC01: Lấy thông tin retry_cooldown từ API (REST GET)', async ({ request }) => {
        
        // 1. CHUẨN BỊ DATA TỪ cURL
        // Gán nguyên cái đường link dài ngoằng của dev vào một biến hằng số
        const endpoint = 'https://dev.osglenfiddichglobel.club/cms/api/remote-config/hilo.vault-run-v2/metrics/master_config/retry_cooldown?userId=ac67b6bc-233a-4462-aad8-2635a29167ee&gameId=hilo.vault-run-v2';

        // 2. GỬI REQUEST
        // Áp dụng đúng phương thức GET và nhét cái Header của dev vào
        const response = await request.get(endpoint, {
            headers: {
                'Accept': 'application/json'
            }
        });

        // 3. KIỂM TRA MÃ TRẠNG THÁI (STATUS CODE)
        // Nếu Dev code chuẩn, lấy data thành công phải trả về 200
        expect(response.status()).toBe(200);

        // 4. GIẢI MÃ DỮ LIỆU
        const responseBody = await response.json();
        
        // In ra màn hình Terminal để bạn xem tận mắt Dev đang trả về cái gì
        console.log('📦 Dữ liệu API trả về:', JSON.stringify(responseBody, null, 2));

        // 5. KIỂM TRA DỮ LIỆU (ASSERTION)
    
        expect(responseBody).toBeDefined();
    });
    
});