import { IUser } from "./user-model";
import { IWarehouseAddress } from "./warehouse-address-model";

export class PackingWarehouseModel {
    id?: number;
}

export class WarehousePackingBillModel {
    id?: number
    code?: string
    storekeeper?: IUser
    warehouse?: IWarehouseAddress
    packing_by?: IUser
    created_by?: IUser
    reason_type?: WAREHOUSE_PACKING_TYPE
    status?: PACKING_WAREHOUSE_STATUS
    status_title?: number
    order_ids?: number[]
    request_packing_ids?: number[]
    reference_type?: number
    only_request_packing_products?: number
    notes?: string
    due_date?: string
    packing_at?: string
    created_at?: string
    package_count?: number
    group_bundle_count?: number
    redundant_product_count?: number
    documents?: any[]
    attachments?: any[]
    reference_import?: any
    reference_export?: any
    packages?: any[]
    groups_bundles?: any[]
    redundant_products?: any[]
}

export enum WAREHOUSE_PACKING_TYPE {
    ALL = 99,
    ORDER = 1,
    COMBO = 2,
    NEW_PRODUCT = 3,
    OTHER = 4,
}

export enum PACKING_WAREHOUSE_STATUS {
    STATUS_NEW = 1,
    STATUS_PACK_CONFIGURATION = 2,
    STATUS_CHECKING = 3,
    STATUS_PACKING = 4,
    STATUS_COMPLETED = 5,
    STATUS_CANCELED = 6,
    STATUS_DRAFT = 7
}

export enum EXCLUDE_REFERENCE_TO_PACKING_BILL {
    REFERENCE_EXCULDE_EXPORT = 1, // Loại trừ phiếu đóng gói đã tham chiếu cho phiếu xuất kho
    REFERENCE_EXCULDE_IMPORT = 2 // Loại trừ phiếu đóng gói đã tham chiếu cho phiếu nhập kho
}

