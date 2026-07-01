import { ITax } from "../based/servers/params";
import { IUser } from "./user-model";
import { VendorModel } from "./vendor-model";
import { IWarehouseAddress } from "./warehouse-address-model";

interface IExpectedQty {
    qty: number;
    counting_unit_id: number;
    counting_unit_name: string;
    price: number;
    value_total: number;
}

export class IProductInOrderBill {
    purchase_order_lists_id?: number;
    inventory_import_list_id?: number;
    product_id?: number;
    vendor_id?: number;
    vendor_info?: {
        id: number,
        name: string
    };
    factory_id?: number;
    factory_name?: string;
    expected_qty?: IExpectedQty[]; // You can replace `any[]` with the correct type for expected_qty if known
    tax?: ITax[];
}


export class OrderWarehouseModel {
    id?: number;
    code!: string;
    barcode_url!: string;
    order_by?: IUser;
    created_by?: IUser;
    status?: number;
    status_title?: string;
    reason?: string;
    attachments?: string;
    created_at?: string;
    lastest_update_at?: string;
    url_detail?: string;
    warehouse?: IWarehouseAddress;
    import_at?: string;
    vendors?: VendorModel[];
    products?: any[];
    tax_amount?: number;
    value_total?: number;
    grand_total?: number;
    linked_inventory_import_lists?: LinkedImportList[]
}



export type LinkedImportList = {
    id: number
    code: string
    status: number
    status_label: string
}

export enum EXCULDE_REFERENCES_TO_ORDER_BILL {
    REFERENCE_EXCULDE_IMPORT = 1, //loại trừ phiếu đặt hàng đã tham chiếu cho phiếu nhập kho
}






