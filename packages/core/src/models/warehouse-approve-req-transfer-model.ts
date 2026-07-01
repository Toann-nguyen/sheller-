import { IUser } from "./user-model";
import { IWarehouseAddress } from "./warehouse-address-model";

export class ApproveReqTransferWarehouseModel {
    id?: number;
    code?: string;
    barcode_url?: string;
    created_by?: IUser;
    status?: number;
    receive_by?: string;
    from_warehouse?: IWarehouseAddress;
    to_warehouse?: IWarehouseAddress;
    status_title?: string;
    attachments?: string;
    created_at?: string;
    due_date?: string;
    reason?: number;
    reason_type? : number
    type_temp?: "other"

}
export enum WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE {
    ALL = 0,
    PRODUCT = 1,
    PACKAGE = 2,
    WAIT_APPROVE = 3,
}
export enum APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS {
    STATUS_WAIT_ACCEPTANCE = 1,//Chờ phê duyệt
    STATUS_ACCEPTED = 2,//Đã phê duyệt
    STATUS_DISCUSSING = 3,//Đang trao đổi
    STATUS_CANCELED = 4, // hủy bỏ 
    STATUS_REFUSE = 5,//Từ chối 
    STATUS_DRAFT = 6, // nháp
}
export enum REASON_REFUSE_APPROVE_REQ_TRANSFER {
    REASON_REFUSE_NO_NEED_ANYMORE = 1, // Không có nhu cầu luân chuyển nữa
    REASON_REFUSE_OUTDATE = 2, // Đã quá hạn chuyển
    REASON_REFUSE_OTHER = 3 ,// Khác
}