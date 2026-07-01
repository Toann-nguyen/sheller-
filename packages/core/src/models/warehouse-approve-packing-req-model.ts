import { IWarehouseAddress } from "./warehouse-address-model";

export class ApprovePackingReqWarehouseModel {
    id?: number;
    code?: string;
    barcode_url?: string;
    request_by!: {
        id: number;
        fullname: string;
    }
    reason_type?: string
    status?: APPROVE_PACKING_REQ_WAREHOUSE_STATUS
    packing_due_date?: any
    attachments?: string;
    notes?: string;
    created_at?: string
    created_by!: {
        id: number;
        fullname: string;
    }
    items?: any;
    warehouse?: IWarehouseAddress

}


export enum WAREHOUSE_APPROVE_PACKING_REQ_TYPE {
    ALL = 0,
    NEW_PRODUCT = 1,
    COMBO = 2,
    WAIT_APPROVE = 3,
    DRAFT = 4,
}
export enum APPROVE_PACKING_REQ_WAREHOUSE_STATUS {
    STATUS_WAIT_ACCEPTANCE = 1,//Chờ phê duyệt
    STATUS_ACCEPTED = 2,//Đã phê duyệt
    STATUS_DISCUSSING = 3,//Đang trao đổi
    STATUS_CANCELED = 4, // hủy bỏ 
    STATUS_REFUSE = 5,//Từ chối 
    STATUS_DRAFT = 6, // nháp
}
export enum REASON_REFUSE_APPROVE_PACKING_REQ {
    REASON_REFUSE_INGREDIENT = 1,// Các sản phẩm thành phần không còn kinh doanh
    REASON_REFUSE_GROUP_BUNDLE = 2, // Combo/sản phẩm mới không còn kinh doanh
    REASON_REFUSE_OTHER = 3, // Khác


}
