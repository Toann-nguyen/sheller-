import { IOrder } from "../based/servers";
import { PackageModel } from "./package-model";
import { TransferModel } from "./transfer-model";
import { IUser } from "./user-model";
import { IWarehouseAddress } from "./warehouse-address-model";
import { WarehouseLocationModel } from "./warehouse-location-model";

export class InventoryListModel {
    id?: number;
    code!: string;
    barcode_url?: string;
    status?: number;
    reason_type?: number;
    status_title?: string;
    created_by?: IUser;
    checking_by?: IUser;
    due_date?: string;
    created_at?: string;
    attachments?: string
    documents?: any
    order_ids?: number[]
    order_info?: IOrder[]
    package_info?: PackageModel[]
    stock_transfer_list_ids?: number[]
    stock_transfer_list_info?: TransferModel[]
    storekeeper?: IUser
    warehouse?: IWarehouseAddress
    warehouse_block_list_ids?: WarehouseLocationModel[]


}

export enum INVENTORY_REASON_TYPE {
    ALL = 0,
    REASON_PODUCT = 1,
    REASON_POSITION = 2,
    REASON_ORDER = 3,
    REASON_TRANSFER = 4
}