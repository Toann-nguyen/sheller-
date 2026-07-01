export enum PROPS_MINING_APPROSAL_SCREEN {
    ALL = 1,
    WAITING = 2,
    AGREE = 3,
    REFUSE = 4,
    CANCEL = 6
}

export enum APPROVAL_STATUS {
    NOT_APPROVED = 1, //Chưa phê duyệt,
    APPROVED = 2, // Đồng ý
    REFUSE = 3, // TỪ chối
}

export enum PROPS_MINING_APPROSAL_STATUS {
    STATUS_NEW = 1, //Mới - Khi đã tạo mới thành công đề xuất (Hoàn thành 3 bước)
    STATUS_APPROVAL = 2, //Đang phê duyệt - Khi đã tạo mới thành công đề xuất (Hoàn thành 3 bước), và có ít nhất 1 người phê duyệt (Không có người nào từ chối)
    STATUS_APPROVAL_APPROVED = 3, // Đồng ý  - Khi đã tạo mới thành công đề xuất (Hoàn thành 3 bước), và toàn bộ đã phê duyệt
    STATUS_APPROVAL_REJECTED = 4, // Từ chối - Khi đã tạo mới thành công đề xuất (Hoàn thành 3 bước), và có ít nhất 1 người từ chối
    STATUS_FINISHED = 5, // Hoàn thành  - Trạng thái hoàn thành kh có ở nghiệp vụ này
    STATUS_CANCELED = 6 // Huỷ - Đề xuất bị hủy
}

export enum PROPS_MINING_POLICY_TYPE {
    OFFICIAL_DEPOSIT = 1, //Đặt cọc chính thức
    REGISTER_TO_WAIT = 2, //Đăng ký chờ
}


export enum PROPS_MINING_COMMITSSION_PAYMENT_TYPE {
    END_OF_MINING = 1, // Thanh toán vào cuối kỳ khai thác
    AFTER_SIGN_CONTRACT = 2, // Thanh toán ngay sau khi khách ký hợp đồng
    OTHER = 3 //Khác
}

export enum STEP_CREATE_MINING {
    MAKE_BILL = 1,
    APPROVAL = 2,
    COMPLETE = 3
}