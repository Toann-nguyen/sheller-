export enum CHAT_STATE {
    CONNECTED = "CONNECTED",
    CONNECTING = "CONNECTING",
    DISCONNECT = "DISCONNECT",
}

export class ChatEventResponse {
    data: any;
    message: string = "";
    status: boolean = false;
    total?: number;
    total_filter?: number;
}

export enum CodeStatus {
    //
    ZALO_SUCCESS = 201,
    FACEBOOK_PAGE_SUCCESS = 202,
    //
    ZALO_OFFICAL_ACCOUNT_IS_DISABLE = 501, // Tài khoản OA đã bị xoá
    ZALO_OFFICAL_ACCOUNT_NOT_EXIST = 502, // Tài khoản OA không tồn tại
    ZALO_OFFICAL_ACCOUNT_NOT_VERIFIED = 503, // Tài khoản OA chưa xác thực
    ZALO_OFFICAL_ACCOUNT_NEED_TO_UPGRADE_OA_TIER = 504, // Tài khoản OA chưa mua gói dịch vụ
    FACEBOOK_PAGE_ACCOUNT_NOT_GRANT_FULL_PERMISSION = 505, //Thêm page không thành công. Vui lòng cho phép đầy đủ các quyền với page của bạn .
}

export enum ChatAccountStatus {
    CONNECT = 'CONNECT', // Tài khoản đang hoạt động
    ACCOUNT_DISCONNECT = 'ACCOUNT_DISCONNECT', //Tài khoản mất kết nối 
    ACCOUNT_TOKEN_EXPIRE = 'ACCOUNT_TOKEN_EXPIRE_RETRY_LOGIN', // Tài khoản/page/oa  mất session, hãy đăng nhập lại từ đầu
    AGENT_DISCONNECT = 'AGENT_DEVICE_DISCONECT', // THiết bị agent mất kết nối 
    ACCOUNT_RE_LOGING = "ACCOUNT_IS_RE_LOGIN", // Tài khoản đang đăng nhập lại 
    USER_LOGOUT_ACCOUNT = 'USER_LOGOUT_ACCOUNT', // Người dùng đã logout tài khoản 
    ACCOUNT_BLOCK = 'ACCOUNT_BLOCK', // Tải khoản bị block 
}