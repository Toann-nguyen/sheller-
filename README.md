#### Reseller Multi Platform
1. Yêu cầu môi trường để project hoạt động: 
    - Node version >= 18
    - Yêu cầu sử dụng pnpm (cài pnpm thì lên google tìm cách cài cho từng hệ điều hành)
    * Đối với mobile:
        Sử dụng React Native CLI: https://reactnative.dev/docs/environment-setup
        /ios  thì cần ruby version 2.7.6
2. Cài đặt môi trường:
    - Để chuẩn hóa và đồng nhất thư viện giữa các thành viên với nhau. Dự án sẻ chỉ sử dụng pnpm để cài thư viện. Vì thế yêu cầu cài pnpm cho thiết bị của bạn.
    - Ở thư mục root của dự án chạy lệnh "pnpm install" để cài node_modules cho toàn bộ các dự án.
    - Với folder "mobile":
        * Trong trường hợp code ios trên macos: 
            + Chạy lệnh "bundle install" (Nhớ để ý dùng ruby v2.7.6, kiểm tra đang dùng phiên bản nào chạy lệnh ruby -v)
            + Sau đó vào "cd ios" => "bundle exec pod install"   
    - Để chạy dự án web. Ta cần trỏ vào thư mục web
         + cd packages/web
         + sau đó chạy lệnh pnpm dev (chú ý dự án sẽ sử dụng cổng :3003)
         
3. Cấu trúc project được xây dựng theo hướng module và áp dụng thiết kế monorepo:
    Dự án gồm nhiều project nhỏ nằm trong folder packages:
    Trong đó folder core là nơi chưa logic xử lý dùng chung, các config, các hàm call api nơi mà các project khác gọi đến để sử dụng
        - core
            --src
            ----src/based
            ------src/based/configs
            ------src/based/servers
            ------src/based/common
            ------src/based/providers
            ----src/stores
            ----src/modules
            ------src/modules/"name_module"/provider
            ------src/modules/"name_module"/usecase
            ----src/models
        - mobile
            --src
                ----src/based
                ------src/based/assets
                ------src/based/components
                ------src/based/common
                ------src/based/containers
                ------src/based/realm
                ----src/modules
                ------src/modules/"name_module"/components
                ------src/modules/"name_module"/containers
                ------src/modules/"name_module"/screens
                ----src/navigations
        - web
            --src
                ----src/based
                ------src/based/assets
                ------src/based/components
                ------src/based/common
                ------src/based/containers
                ----src/modules
                ------src/modules/"name_module"/components
                ------src/modules/"name_module"/containers
                ------src/modules/"name_module"/screens
                ----src/navigations
4. Quy định khi làm việc: 
    - Quy định đặt tên file, folder: Chữ thường, nối với nhau bằng dấu gạch ngang "-";
    - Quy định tạo branch mới:
        => dev/[version]/[mobile/web]/[feature/fix_bug/refactor]/"tên branch"
        + Trong đó [version] là số version của phiên bản hiện tại ví dụ: 1.0.0
        + [mobile/web] là tên của platform đang làm: ví dụ "web" hoặc "mobile"
        + [feature/fix_bug/refactor] là mục đích của task công việc sẽ làm: ví dụ nếu là fix bug tính năng thì sẽ là "fix_bug" hoặc nếu là phát triển tính năng mới thì là "feature"
        + "Tên branch" tạo dựa trên task việc
        * Ví dụ ở version 1.0.0 với platform là "web" và phát triển tính năng mới là "login" sẽ đặt tên branch như sau:
        => dev/1.0.0/web/feature/login
1