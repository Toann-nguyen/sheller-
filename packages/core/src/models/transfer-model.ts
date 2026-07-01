import { IUser } from "./user-model";
import { IWarehouseAddress } from "./warehouse-address-model";

export class TransferModel {
    id?: number;
    code?: string;
    barcode_url?: string;
    created_by?: IUser;
    status?: number;
    receive_by?: string;
    from_warehouse?: IWarehouseAddress;
    to_warehouse?: IWarehouseAddress;
    items?: any[]
    status_title?: string;
    attachments?: string;
    created_at?: string;
    due_date?: string;
    reason_type?: number;
    type_temp?: "other"
}

export enum TRANSFER_STATUS {
    STATUS_WAIT_ACCEPTANCE = 1,
    STATUS_ACCEPTED = 2,
    STATUS_DISCUSSING = 3,
    STATUS_CANCELED = 4,
    STATUS_REFUSE = 5,
    STATUS_DRAFT = 6
}


export enum TRANSFER_TYPE {
    ALL = 0,
    PRODUCT = 1,
    PACKAGE = 2,
}

export enum EXCLUDE_REFERENCE_TO_TRANSFER_REQUEST {
    REFERENCE_EXCULDE_EXPORT = 1, // Loại trừ phiếu đã tham chiếu cho phiếu xuất kho
    REFERENCE_EXCULDE_CHECKING = 2, // Loại trừ phiếu đã tham chiếu cho phiếu kiểm kho
}
