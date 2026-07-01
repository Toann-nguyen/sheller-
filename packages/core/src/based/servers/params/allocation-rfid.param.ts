import { makeObservable, observable } from "mobx";
import { IUser, IWarehouseAddress, RFIDModel } from "../../../models";
import { ActionCheckRFIDType, ActionScanRFIDType } from "./create-rfid.param";
import { IProduct } from "./product.param";

export class AllocationRFIDModel {
    @observable id?: string = undefined;
    @observable step?: AllocationRFIDStep = AllocationRFIDStep.ADD;
    @observable code?: string = undefined;
    @observable warehouse?: IWarehouseAddress = undefined;
    @observable created_by_id?: string = undefined;
    @observable created_by_name?: string = undefined;
    @observable tag_recipient?: IUser = undefined;
    @observable tag_receiver?: IUser = undefined;
    @observable storekeeper?: IUser = undefined;
    @observable created_at?: string = undefined;
    @observable type?: AllocationOption = AllocationOption.RFID;
    @observable option_type?: AllocationOptionType = AllocationOptionType.SAME;
    @observable isScanning?: boolean = false;
    @observable dataTags: TagRFIDWithProduct[] = [];
    @observable product?: ProductRFIDExtent = undefined;
    @observable status?: AllocationStatus = AllocationStatus.NEW;
    @observable number_tag?: number = 0;
    @observable rfid_reader_id?: string = undefined;
    @observable tag_date?: string = undefined;
    @observable actionScan?: ActionScanRFIDType = ActionScanRFIDType.NEW;
    @observable actionCheck?: ActionCheckRFIDType = ActionCheckRFIDType.CHECK;
    @observable checkProcess?: boolean = false;
    @observable isChecked?: boolean = false;


    @observable config_allocation?: {
        is_barcode_tag: number,
        is_key_tag: number,
        is_change_password_tag: number
    } = {
            is_barcode_tag: 0,
            is_key_tag: 0,
            is_change_password_tag: 0,
        }
    constructor() {
        makeObservable(this);
    }
}

export class TagRFIDWithProduct extends RFIDModel {
    @observable product?: IProduct = undefined;
    @observable product_id?: string = undefined;
    @observable counting_unit_id?: number = undefined;
    @observable counting_unit_name?: string = undefined;
}

export class ProductRFIDExtent extends IProduct {
    // @observable qtyExport?: QtyExport[] = [];
    @observable counting_unit_id?: number = undefined;
    @observable counting_unit_name?: string = undefined;
    @observable quantity: number = 0;
    @observable qtyRFID?: any = undefined;
    constructor() {
        super();
        makeObservable(this);
    }
}

class QtyExport {
    qty?: number;
    counting_unit_id?: number;
    counting_unit_name?: string;
    constructor() {
        makeObservable(this);
    }
}

export enum AllocationStatus {
    NEW = 1,
    INPROGESS = 2,
    COMPLETED = 3,
    CANCEL = 4,
    DRAFT = 5,
}


export enum AllocationOption {
    RFID = 1,
    PRODUCT = 2,
}

export enum AllocationOptionType {
    SAME = 1,
    CUSTOM = 2,
}

export enum AllocationRFIDStep {
    ADD = 1,
    CHECK = 2,
    SUCCESS = 3
}
