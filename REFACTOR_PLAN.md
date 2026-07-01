# Refactor & Optimization Plan (March 2026)

## 🎯 Mục tiêu
- **Chuẩn hóa (Standardization)**: Thống nhất coding style, validation và state management trên tất cả packages.
- **Tối ưu hóa (Optimization)**: Khắc phục các rủi ro từ việc chia nhỏ CSS thủ công và quản lý bundle hiệu quả hơn.
- **Hiện đại hóa (Modernization)**: Chuyển dịch sang các thư viện type-safe và build tools tốc độ cao (Vite).

---

## 🛠 Lộ trình thực hiện (Roadmap)

### Phase 1: Chuẩn hóa Code Style & Documentation
*Thời gian dự kiến: 1-2 ngày*

- [ ] **1.1. Cập nhật `.prettierrc` toàn hệ thống**:
    - Thay đổi `tabWidth: 2` (thay vì 4) để tối ưu hiển thị JSX.
    - Thay đổi `trailingComma: "es5"` để giảm nhiễu trong Git Diff.
- [ ] **1.2. Đồng bộ `AGENTS.md`**:
    - Cập nhật hướng dẫn MobX: Chuyển từ Decorators sang `makeAutoObservable`.
    - Thêm mục quản lý `z-index` trung tâm.
    - Khuyến nghị sử dụng **Zod** thay cho `class-validator`.

### Phase 2: Kiến trúc & Thư viện (Architectural Alignment)
*Thời gian dự kiến: 3-5 ngày*

- [ ] **2.1. Thống nhất Validation Layer**:
    - Thay thế dần `class-validator` và `class-transformer` bằng **Zod**.
    - Xây dựng các schema dùng chung trong `packages/core`.
- [ ] **2.2. Chuẩn hóa MobX Store**:
    - Refactor các store đang dùng Decorators sang pattern `constructor { makeAutoObservable(this) }`.
    - Đảm bảo `packages/mobile` cũng áp dụng pattern này (hiện đang dùng Babel plugin cũ).
- [ ] **2.3. Quản lý UI Tokens**:
    - Tạo tệp `packages/core/src/theme/constants.ts` để định nghĩa `Z_INDEX`, `SPACING`, `COLORS`.

### Phase 3: Tối ưu hóa Build & Hiệu năng
*Thời gian dự kiến: 2-3 ngày*

- [ ] **3.1. Dọn dẹp `packages/web`**:
    - Gỡ bỏ hoàn toàn `react-scripts` và cấu hình Webpack cũ.
    - Chuyển hẳn sang Vite để đồng bộ với `web-gateway`.
- [ ] **3.2. Sửa lỗi CSS Strategy (Tailwind)**:
    - Khôi phục `@import 'tailwindcss/utilities'` trong `index.css`.
    - Sử dụng tính năng **Purge/Content** của Tailwind 3+ và Vite để tự động tối ưu thay vì chia file thủ công (tránh lỗi FOUC).
- [ ] **3.3. Cải thiện Bundle Splitting**:
    - Nhóm các thư viện nhỏ vào `vendor` thay vì chia quá lẻ (giảm số lượng HTTP requests).

### Phase 4: Monitoring & Testing
*Thời gian dự kiến: 2 ngày*

- [ ] **4.1. Tích hợp Web Vitals thực tế**:
    - Cài đặt script theo dõi LCP, FID, CLS thực tế của người dùng (RUM).
- [ ] **4.2. Viết Unit Test cho Core Logic**:
    - Bổ sung test cho các hàm tính toán quan trọng trong `packages/core` bằng Vitest.

---

## ⚠️ Rủi ro & Lưu ý (Common Pitfalls)

1. **Z-index War**: Khi refactor z-index, cần kiểm tra kỹ các thư viện bên thứ ba (Ant Design, Swiper, v.v.) để không bị đè lớp (overlay).
2. **Mobile Compatibility**: Khi thay đổi MobX pattern, cần test kỹ trên cả iOS và Android để đảm bảo Hermes engine xử lý tốt `makeAutoObservable`.
3. **FOUC (Flash of Unstyled Content)**: Nếu gộp lại CSS utilities, cần kiểm tra kích thước file cuối cùng để đảm bảo không chặn (block) render quá lâu.

---

## 📈 Kết quả kỳ vọng
- Bundle size giảm thêm ~10-15% nhờ gỡ bỏ các thư viện cũ.
- Tốc độ build (Hot Reload) tăng ~2x sau khi chuyển hoàn toàn sang Vite.
- Codebase dễ bảo trì hơn, giảm 30% thời gian Review Code do đã thống nhất quy chuẩn.
