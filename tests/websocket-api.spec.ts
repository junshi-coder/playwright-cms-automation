import { test, expect, request } from '@playwright/test';
import WebSocket from 'ws';

const WS_URL = 'wss://dev.osglenfiddichglobel.club/connection/websocket?cf_ws_frame_ping_pong=true';
const LOGIN_URL = 'https://dev.osglenfiddichglobel.club/auth/api/v1/games/hilo.vault-run-v2/login';

// Sử dụng .serial để ép Playwright chạy tuần tự từng test case một
test.describe.serial('Thực chiến WebSocket API - Tự động hóa Token', () => {
    let ws: WebSocket;
    let dynamicToken = '';

    // =================================================================
    // BỘ CÔNG CỤ: BẪY THÔNG MINH BẮT SỰ KIỆN WS
    // =================================================================
    const sendAndAwaitResponse = (payload: any, expectedId: number): Promise<any> => {
        return new Promise((resolve, reject) => {
            const messageListener = (data: WebSocket.Data) => {
                try {
                    const response = JSON.parse(data.toString());
                    console.log(`👀 [ID ${expectedId}] Server trả về:`, JSON.stringify(response));

                    if (response.id === expectedId) {
                        ws.off('message', messageListener); 
                        resolve(response);
                    }
                } catch (error) {
                    // Bỏ qua rác
                }
            };

            ws.on('message', messageListener);
            ws.send(JSON.stringify(payload));

            // Đặt đồng hồ bấm giờ 5 giây
            setTimeout(() => {
                ws.off('message', messageListener);
                reject(new Error(`Timeout! Server không trả lời cho gói tin ID: ${expectedId}`));
            }, 5000);
        });
    };

    // =================================================================
    // BƯỚC 1: SETUP - GỌI API LẤY TOKEN -> MỞ KẾT NỐI -> XÁC THỰC
    // =================================================================
    test.beforeAll(async () => {
        console.log('🔄 Đang gọi REST API để lấy Token mới...');
        const apiContext = await request.newContext();
        const loginResponse = await apiContext.post(LOGIN_URL, {
            data: {
                "loginType": "guest",
                "displayName": "viet20"
            }
        });

        expect(loginResponse.ok()).toBeTruthy(); 
        const loginData = await loginResponse.json();
        
        dynamicToken = loginData.accessToken || loginData.data?.accessToken; 
        console.log(`🔑 Đã lấy Token thành công! (Bắt đầu bằng: ${dynamicToken.substring(0, 15)}...)`);

        ws = new WebSocket(WS_URL);
        await new Promise<void>((resolve, reject) => {
            ws.on('open', () => {
                console.log('✅ Đã kết nối đường ống mạng!');
                resolve();
            });
            ws.on('error', (err) => reject(err));
        });

        console.log('🔐 Đang xuất trình Token xác thực...');
        const authPayload = {
            "id": 1,
            "connect": { "token": dynamicToken }
        };
        
        const authResponse = await sendAndAwaitResponse(authPayload, 1);
        expect(authResponse.error).toBeUndefined();
        console.log('🔓 Xác thực thành công! Sẵn sàng test tính năng.');
    });

    test.afterAll(() => {
        if (ws && ws.readyState === WebSocket.OPEN) {
            ws.close();
            console.log('🔌 Đã đóng kết nối.');
        }
    });

    // =================================================================
    // BƯỚC 2: TEST CÁC TÍNH NĂNG WEBSOCKET (ĐÃ LỌC CASE LỖI)
    // =================================================================

    test('TC01: Lấy thông tin Player (ID 15)', async () => {
        const payload = {"id":15,"rpc":{"method":"hilo-vault-run-v2:player"}};
        const response = await sendAndAwaitResponse(payload, 15);
        
        expect(response).toBeDefined();
        expect(response.id).toBe(15);
        expect(response.error).toBeUndefined();
    });

    test('TC02: Lấy thông tin Thể lực - Stamina (ID 17)', async () => {
        const payload = {"id":17,"rpc":{"method":"hilo-vault-run-v2:getStamina"}};
        const response = await sendAndAwaitResponse(payload, 17);
        
        expect(response).toBeDefined();
        expect(response.id).toBe(17);
        expect(response.error).toBeUndefined();
    });
});