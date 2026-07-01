Case 1:
- Mặc định contact có conversation có lastmessage mới nhất thì lên trước
- Resseler Backend phải trả lại danh sách Contact theo thư tự contact có lastmessage mới nhất. (tức api/leads phải sort được theo lasted_message_at) 
=> Xuất hiện ở lần đầu tiên làm việc. Có nghĩa là:
 + Ngay sau khi đăng nhập bấm vào chức năng chat thì khởi tạo IndexedDB
 + Sau khi đã chạy chức năng trên. Mà tức chức năng khác quay lại chức năng "chat" thì sẽ không lấy lại dữ liệu từ Reseler Backend
 * Lưu ý: Khi kết thúc phiên (session -ví dụ: 15phút 1 phiên làm việc) thì hệ thống sẽ clear IndexedDB


Case 2: Vẫn trong phiên làm việc, và trong danh sách Contact có hành động thực hiện loadmore dữ liệu:
- Dữ liệu được trả lại là page đầu tiên theo thứ tự order trên backend hiện có.
- Có thể lúc này có 1 phần dữ liệu trả lại bị trùng với dữ liệu đã lấy trước đó, thì client sẽ update những dữ liệu bị trùng.

Case 3: Khi có 1 message mới bắn đến client.
1. Insert tin nhắn mới vào bảng Message. Sau đó kiểm tra conversation đó đã được lưu trữ vào DB chưa. 
 - Nếu chưa có conversation trong DB thì sẽ get conversation (SChat) đó về và insert vào bảng Conversation. Sau đó check tiếp với bảng Contact
    + Nếu Contact gắn với conversation chưa tồn tại trên hệ thống thì sẽ get Contact(Backend) về và insert vào DB và update last_message vào cho contact đó
    + Nếu Contact đã tồn tại thì update last_message vào contact tương ứng
    + Update lại vị trí contact trong danh sách Contacts
- Nếu đã có conversation trong DB thì sẽ update last_message vào Conversation. Sau đó check tiếp với bảng Contact
    + Nếu Contact gắn với conversation chưa tồn tại trên hệ thống thì sẽ get Contact về và insert vào DB và update last_message vào cho contact đó
    + Nếu Contact đã tồn tại thì update last_message vào contact tương ứng
    + Update lại vị trí contact trong danh sách Contacts

Note: Giao diện cần cập nhật:
 - Có thêm filter ở màn hình Contact/Customer:
    + Sort được danh sách contact theo last_message và hiển thị thử tự ưu tiên:
        Contact có last_message, Contact có ngày giao mới nhất.
    + Sort được danh sách Contact theo ưu tiên ngày giao. Thứ tự hiển thị:
        Contact có ngày giao mới nhất, Contact có last_message, 
