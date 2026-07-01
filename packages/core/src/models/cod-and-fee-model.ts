import { makeObservable, observable } from "mobx";
import { PackageModel } from "./package-model";
import { ShippingPartnerModel } from "./shipping-partner-model";
import { IWarehouseAddress } from "./warehouse-address-model";

export class CodAndFeeModel {
    id?: number;
    code!: string;
    barcode_url!: string;
    fee_check_at?: string;
    warehouse?: IWarehouseAddress;
    status?: FEE_CHECK_BILL_STATUS;
    status_title?: string;
    attachments?: string;
    lastest_update_at?: string;
    receive_by_id?: number
    receive_by_name?: string
    documents?: CheckBillDocument[]
    created_at?: string
    created_by_id?: number
    created_by_name?: string
    ref_documents: any
    ship_vendor_info?: ShippingPartnerModel
    transportforcontrol_at?: string
    transportforcontrol_by_id?: number
    transportforcontrol_by_name?: string
    transportforcontrol_details?: TransportForControllDetailModel[]
    reconcilation_files?: CheckBillDocument[] = []
}

export class TransportForControllDetailModel extends PackageModel {
    package_code?: string
    package_id?: number
    check_packing_status?: ACTION_RECONCILIATION_TYPE
    check_packing_status_code?: string
    created_by_id?: number
    created_by_name?: string
    deleted_at?: string
    deleted_by_id?: number
    deleted_by_name?: number
    delivery_status?: string
    delivery_status_code?: string
    fee?: string
    lastest_update_at?: string
    lastest_update_by_id?: number
    lastest_update_by_name?: string
    packing_ets_fee?: string
    packing_id?: number
    packing_type?: string
    packing_weight?: string
    ship_vendor_fee?: any
    ship_vendor_weight?: number
    ship_vendor_height?: number
    ship_vendor_width?: number
    ship_vendor_long?: number
    shipping_characteristics?: number[]
    ship_vendor_specification_id?: number
    ship_vendor_specification_name?: string
    shipping_account_name?: string
    shipping_address_from?: string
    shipping_address_to?: string
    total_price?: string
    total_value?: string
    tracking_code?: string
    transportforcontrol_list_id?: number
    controlling_bill_code?: string
}

export class CheckBillDocument {
    @observable idMapping?: string;
    @observable id?: number;
    @observable filename?: string;
    @observable filesize?: number;
    @observable created_at?: string;
    @observable created_by_name?: string;
    @observable url?: string;

    constructor(json?: CheckBillDocument) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }
}

export enum FEE_CHECK_BILL_STATUS {
    ALL = 0,
    STATUS_NEW = 1,
    STATUS_CONTROLING = 2,
    STATUS_FINISHED = 3,
    STATUS_CANCELED = 4,
    STATUS_DRAFT = 5,
}

export enum ACTION_RECONCILIATION_TYPE {
    DEFAULT = "0",
    CHECK_PACKING_STATUS_JOINT = "1",
    CHECK_PACKING_STATUS_NEED_TO_EXCHANGE = "2",
}