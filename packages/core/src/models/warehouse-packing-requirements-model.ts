import { ProductPackingReqExtends } from "../based/servers";
import { IWarehouseAddress } from "./warehouse-address-model";

export class PackingRequirementsWarehouseModel {
    id?: number;
    code?: string;
    barcode_url?: string;
    request_by!: {
        id: number;
        fullname: string;
    }
    reason_type?: string
    status?: PACKING_REQUIREMENTS_WAREHOUSE_STATUS
    packing_due_date?: any
    attachments?: string;
    notes?: string;
    created_at?: string
    created_by!: {
        id: number;
        fullname: string;
    }
    items!: ProductPackingReqExtends[];
    warehouse?: IWarehouseAddress;
}


export enum WAREHOUSE_PACKING_REQUIREMENTS_TYPE {
    ALL = 0,
    NEW_PRODUCT = 1,
    COMBO = 2,
    WAIT_APPROVE = 3,
    DRAFT = 4,
}

export enum REASON_PACKING_REQUIREMENTS_TYPE {
    REASON_TYPE_BUNDLE = 1, // Thành sản phẩm mới
    REASON_TYPE_GROUP = 2 // Thành combo

}
export enum PACKING_REQUIREMENTS_WAREHOUSE_STATUS {
    STATUS_WAIT_ACCEPTANCE = 1,
    STATUS_ACCEPTED = 2,
    STATUS_DISCUSSING = 3,
    STATUS_CANCELED = 4,
    STATUS_REFUSE = 5,
    STATUS_DRAFT = 6,
}

export enum EXCLUDE_REFERENCE_TO_PACKING_REQUEST_SLIP {
    REFERENCE_EXCULDE_EXPORT = 1,
    REFERENCE_EXCULDE_PACKING = 2,
}

