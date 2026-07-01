import { IWarehouseAddress } from "./warehouse-address-model";

export class QuantityProductWarehouseModel {
    warehouse_id?: number;
    qty_detail?: QuantityProductDetail[];
    warehouse_info?: IWarehouseAddress;
}
export class QuantityProductDetail {
    productId?: number;
    available!: QuantityProductInfo[];
    saleable!: QuantityProductInfo[];
    up_coming!: QuantityProductInfo[];
    waiting_export!: QuantityProductInfo[];
}

export class QuantityProductInfo {
    counting_unit_id!: number;
    counting_unit_name?: string;
    quantity!: number;
    qty!: number;
}
