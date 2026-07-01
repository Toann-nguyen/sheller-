# Kế hoạch Tối ưu hóa Bundle Splitting - Project `web` (Port 3004)

Tài liệu này trình bày các giải pháp kỹ thuật để giảm kích thước bundle ban đầu và cải thiện tốc độ tải trang (đặc biệt là `/login`) bằng cách phân chia mã nguồn và thư viện (Bundle Splitting).

## 1. Phân tích hiện trạng
- **Thư viện nặng**: `devextreme`, `antd`, `leaflet`, `google-map-react`, `exceljs`, `jspdf`, `sip.js`.
- **Vấn đề**: Các thư viện này hiện đang bị gom vào các nhóm lớn (`vendor-misc`, `vendor-devextreme`), khiến trình duyệt phải tải và parse JS không cần thiết khi người dùng chỉ mới ở trang `/login`.
- **Mục tiêu**: Tách biệt hoàn toàn các thư viện nặng thành các chunks độc lập và chỉ tải chúng khi cần thiết (Lazy load).

## 2. Giải pháp thực hiện

### ✅ Giai đoạn 1: Cấu hình `manualChunks` nâng cao (Vite)
Tách nhỏ các thư viện bên thứ ba thành các chunks chuyên biệt thay vì gom vào "misc":
- **Core Vendor**: React, MobX, Router (Giữ lại để app khởi chạy nhanh).
- **UI Vendor**: Ant Design, DevExtreme (Tách riêng vì chúng rất nặng).
- **Tool Vendor**: Moment, Lodash (Tách riêng vì chiếm dung lượng lớn).
- **Heavy Features**: Leaflet, PDF, Excel, Maps (Chỉ tải khi vào trang nghiệp vụ tương ứng).

### ✅ Giai đoạn 2: Tối ưu hóa Imports (Code-level)
- **Check Side Effects**: Kiểm tra các file `index.ts` (export/import) có gây ra "barrel import" khiến toàn bộ module bị load dù chỉ dùng một function nhỏ hay không.
- **Lazy load components**: Sử dụng `React.lazy()` triệt để hơn cho các components nặng bên trong trang (ví dụ: Modal chứa bảng dữ liệu lớn).

### ✅ Giai đoạn 3: Tối ưu hóa Assets & CSS
- **Font Optimization**: Sử dụng `@fontsource` và chỉ load các weight cần thiết.
- **Image optimization**: Chuyển đổi các hình ảnh minh họa ở trang Login sang định dạng WebP hoặc SVG nén.

## 3. Cấu hình Vite đề xuất (`vite.config.mts`)

```typescript
rollupOptions: {
    output: {
        manualChunks(id) {
            // 1. Core Frameworks (Nên load đầu tiên)
            if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/react-router-dom/')) {
                return 'vendor-core';
            }
            if (id.includes('node_modules/mobx/') || id.includes('node_modules/mobx-react/')) {
                return 'vendor-mobx';
            }

            // 2. UI Libraries (Rất nặng, tách riêng)
            if (id.includes('node_modules/antd') || id.includes('node_modules/@ant-design')) {
                return 'ui-antd';
            }
            if (id.includes('node_modules/devextreme')) {
                return 'ui-devextreme';
            }

            // 3. Heavy Feature Libraries (Chỉ load khi cần)
            if (id.includes('node_modules/leaflet')) return 'feat-map-leaflet';
            if (id.includes('node_modules/google-map-react')) return 'feat-map-google';
            if (id.includes('node_modules/exceljs') || id.includes('node_modules/read-excel-file')) return 'feat-excel';
            if (id.includes('node_modules/jspdf') || id.includes('node_modules/html2pdf.js') || id.includes('node_modules/@react-pdf/renderer')) return 'feat-pdf';
            if (id.includes('node_modules/sip.js')) return 'feat-voip-sip';
            if (id.includes('node_modules/socket.io-client')) return 'feat-socket';

            // 4. Utility Libraries
            if (id.includes('node_modules/moment')) return 'util-moment';
            if (id.includes('node_modules/lodash')) return 'util-lodash';
            if (id.includes('node_modules/date-fns')) return 'util-date-fns';

            // 5. Fallback for other node_modules
            if (id.includes('node_modules/')) {
                return 'vendor-others';
            }
        }
    }
}
```

## 4. Kết quả mong đợi (KPIs)
- **Initial Bundle Size (JS)**: Giảm từ ~3MB xuống còn **< 800KB** cho trang Login.
- **FCP (First Contentful Paint)**: Dưới **1.5s** trên mạng 3G/4G thông thường.
- **TTI (Time to Interactive)**: Dưới **2s**.

## 5. Các bước triển khai (Action Items)
1. [ ] Cập nhật `vite.config.mts` theo cấu hình trên.
2. [ ] Kiểm tra các file `src/modules/auth/login.tsx` xem có vô tình import thư viện nặng nào không.
3. [ ] Build thử nghiệm và sử dụng `rollup-plugin-visualizer` để phân tích kích thước thực tế các chunks.
4. [ ] Kiểm tra lại logic i18n để đảm bảo chỉ load namespace "login" ở trang đăng nhập.

---
*Kế hoạch được lập vào ngày 18 tháng 3 năm 2026*
