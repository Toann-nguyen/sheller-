import { makeObservable, observable } from 'mobx';
import { IOrder } from '../based/servers';
import { TRANSFER_TYPE } from './transfer-model';
import { IUser } from './user-model';
import { VendorModel } from './vendor-model';
import { WarehouseModel } from './warehouse-model';

export class ExportWarehouseModel {
    id?: number;
    code!: string;
    barcode_url!: string;
    storekeeper?: IUser;
    created_by?: IUser;
    deliver_man?: IUser;
    warehouse?: WarehouseModel;
    vendor?: VendorModel;
    status?: INVENTORY_EXPORT_STATUS;
    status_title?: string;
    attachments?: string;
    url_detail?: string;
    import_at?: string;
    created_at?: string;
    lastest_update_at?: string;
    value_total?: string;
    product_count?: number;
    documents?: InventoryExportDocumentModel[] = [];
    reason_type?: REASON_EXPORT_TYPE;
    order_ids?: number[];
    customer_id?: number;
    items?: any[] = [];
    due_date?: string;
    reference_subtab?: number
    transfer_type?: TRANSFER_TYPE;
    customer_info?: null
    export_at?: string
    export_by?: IUser
    notes?: string
    order_info?: IOrder
    packing_by_id?: number
    packing_by_name?: string
    packing_due_date?: string
    packing_list_ids?: number
    packing_list_info?: any
    receive_by?: IUser
    receive_due_date?: string
    reference_import?: number | string
    reference_type?: REFERENCE_TYPE
    request_packing_ids?: number[]
    request_packing_info?: any
    ship_by_user_id?: number
    ship_by_user_info?: any
    ship_by_vendor_id?: number
    ship_by_vendor_info?: any
    shipping_fee?: number
    shipping_type?: SHIPPING_TYPE_EXPORT
    to_warehouse_received_by_id?: number
    transfer_list_ids?: number[]
    transfer_list_info?: any
    transfer_to_warehouse_id?: number
    transfer_to_warehouse_info?: any

}

export class InventoryExportDocumentModel {
    @observable id?: number;
    @observable filename?: string;
    @observable filesize?: number;
    @observable created_at?: string;
    @observable created_by_name?: string;
    @observable url?: string;

    constructor(json?: InventoryExportDocumentModel) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }
}

export enum INVENTORY_EXPORT_STATUS {
    ALL = 0,
    STATUS_NEW = 1,
    STATUS_IN_PROGRESS = 2,
    STATUS_FINISHED = 3,
    STATUS_CANCELED = 4,
    STATUS_DRAFT = 5
}

export enum REASON_EXPORT_TYPE {
    ALL = 0,
    REASON_TYPE_STOCK_TRANSFER = 1, // Xuất hàng để Luân chuyển kho
    REASON_TYPE_CUSTOMER = 2, // Xuất hàng để Giao Khách
    REASON_TYPE_SHIP_VENDOR = 3, // Xuất hàng để Giao ĐVVC
    REASON_TYPE_PACKING = 4, // Xuất hàng để Đóng gói
    REASON_TYPE_ERROR_PROCESSING = 5, // Xuất hàng để Xử lý lỗi/hỏng
    REASON_TYPE_OTHER = 6, // Xuất hàng để Xử lý khác
}
export enum SHIPPING_TYPE_EXPORT {
    SHIPPING_TYPE_SHIP_VENDOR = 1, // Vận chuyển bởi đơn vị vận chuyển
    SHIPPING_TYPE_WAREHOUSE_USER = 2, // Vận chuyển bởi nhân viên kho
}

export enum REFERENCE_TYPE {
    REFERENCE_TYPE_STOCK_TRANSFER_LIST = 1, // Tham chiếu theo phiếu luân chuyển
    REFERENCE_TYPE_OTHER = 2, // Khác
    REFERENCE_TYPE_REQUEST_PACKING = 3, // Tham chiếu theo yêu cầu đóng gói
    REFERENCE_TYPE_PACKING = 4, // Tham chiếu theo phiếu đóng gói
    REFERENCE_TYPE_ORDER = 5, // Tham chiếu theo đơn hàng
}

export enum EXCULDE_REFERENCES_TO_EXPORT_BILL {
    REFERENCE_EXCULDE_IMPORT = 1, // Loại trừ phiếu xuất kho đã tham chiếu cho phiếu nhập kho
}

export enum REFERENCE_SUBTAB {

    TRANSFER_REASON_TYPE_PRODUCT = 1, // tab transfer theo sản phẩm
    TRANSFER_REASON_TYPE_PACKAGE = 2, // tab transfer theo kiện

    PACKING_REASON_TYPE_ORDER = 5, // tab packing theo đơn hàng
    PACKING_REASON_TYPE_COMBO = 4, // tab packing theo combo
    PACKING_REASON_TYPE_NEW_PRODUCT = 3, // tab packing theo sản phẩm

    REQUEST_PACKING_REASON_TYPE_BUNDLE = 6, // tab request packing theo sản phẩm mới
    REQUEST_PACKING_REASON_TYPE_GROUP = 7 // tab request packing thành combo
}