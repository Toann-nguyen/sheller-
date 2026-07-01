import { makeObservable, observable } from "mobx";
import { IUser } from "./user-model";
import { VendorModel } from "./vendor-model";
import { IWarehouseAddress } from "./warehouse-address-model";

export class ImportWarehouseModel {
    id?: number;
    code!: string;
    barcode_url!: string;
    storekeeper?: IUser;
    created_by?: IUser;
    deliver_man?: IUser;
    warehouse?: IWarehouseAddress;
    vendor?: VendorModel;
    status?: INVENTORY_IMPORT_STATUS;
    reason_type!: REASON_IMPORT_TYPE;
    status_title?: string;
    attachments?: string;
    url_detail?: string;
    import_at?: string;
    created_at?: string;
    lastest_update_at?: string;
    value_total?: string;
    product_count?: number;
    documents?: InventoryImportDocumentModel[] = [];
    returning_obj_type?: RETURN_OBJ_TYPE;
    export_list_info: { id: number, code: string }[] = [];
    packing_list_info: { id: number, code: string }[] = [];
    reference_purchase_order: { id: number, code: string }[] = [];
    returning_order_info: { id: number, code: string }[] = [];
}

export class InventoryImportDocumentModel {
    @observable id?: any;
    @observable filename?: string;
    @observable filesize?: number;
    @observable created_at?: string;
    @observable created_by_name?: string;
    @observable url?: string;
    @observable type?: string
    @observable blob?: Blob;
    constructor(json?: InventoryImportDocumentModel) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }
}

export enum INVENTORY_IMPORT_STATUS {
    ALL = 0,
    STATUS_NEW = 1,
    STATUS_IN_PROGRESS = 2,
    STATUS_FINISHED = 3,
    STATUS_CANCELED = 4,
    STATUS_DRAFT = 5,
}

export enum IMPORT_REFERENCE_TYPE {
    REFERENCE_TYPE_PURCHASE_ORDER_LIST = 1, // Tham chiếu theo phiếu đặt hàng

    REFERENCE_TYPE_RECURRING = 2, // Tham chiếu theo định kỳ

    REFERENCE_TYPE_OTHER = 3, // Tham chiếu theo đề nghị khác

    REFERENCE_TYPE_EXPORT_LIST = 4, // Tham chiếu theo phiếu xuất kho

    REFERENCE_TYPE_PACKING_LIST = 5, // Tham chiếu theo phiếu xuất kho

}

export enum REASON_IMPORT_TYPE {
    ALL = 0, // Tất cả    
    REASON_TYPE_DEFAULT = 1,
    REASON_TYPE_TRANSFER_PRODUCT = 2,
    REASON_TYPE_RETURN_PRODUCT = 3,
    REASON_TYPE_PACKING = 4,
    REASON_TYPE_OTHER = 5,

}

export enum RETURN_OBJ_TYPE {
    RETURN_OBJ_TYPE_SHIPPING_VENDOR = 1, // ĐVVC

    RETURN_OBJ_TYPE_EMPLOYEE = 2,

    RETURN_OBJ_TYPE_CUSTOMER = 3,

    RETURN_OBJ_TYPE_OTHER = 4,
}

export enum RETURN_LOCATION_TYPE {
    VENDOR_WAREHOUSE = 1,

    COMPANY_WAREHOUSE = 2,

    OTHER = 3,
}

export enum REFERENCE_RETURN_TYPE {

    REFERENCE_TYPE_ORDER = 1, // Tham chiếu theo đơn hàng

    REFERENCE_TYPE_TRANSPORT_CODE = 2, // Tham chiếu theo mã vận đơn

    REFERENCE_TYPE_PACKAGE = 3, // Tham chiếu theo mã kiện hàng

    REFERENCE_TYPE_EXPORT_BILL = 4, // Tham chiếu theo đơn hàng
}

export enum DELIVERY_RECIEVE_LOCATION_TYPE {
    AT_DOOR_VENDOR = 1,
    AT_DORR_COMPANY = 2,
    AT_OTHER = 3
}