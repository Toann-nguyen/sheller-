import { IsNotEmpty, ValidateNested } from 'class-validator';
import { makeObservable, observable } from "mobx";
import { IUser, IWarehouseAddress, InventoryImportDocumentModel, PackageModel } from "../../../models";
import { TRANSFER_STATUS, TRANSFER_TYPE } from "../../../models/transfer-model";
import { IsOnlyDate } from "../../common";
import { ProductImportExtends } from './import_warehouse.param';
import { IOrder } from './order.param';
import { IProduct } from "./product.param";

export class ValidateInforTransfer {
    @ValidateNested()
    @IsNotEmpty({ message: "error_warehouse_manager" })
    storekeeper?: IUser;

    @ValidateNested()
    @IsNotEmpty({ message: "error_warehouse_name" })
    from_warehouse?: IWarehouseAddress;

    @ValidateNested()
    @IsNotEmpty({ message: "error_warehouse_name" })
    to_warehouse?: IWarehouseAddress;

    @IsOnlyDate()
    transfer_date?: any;

    @ValidateNested()
    @IsNotEmpty({ message: "error_receiver" })
    receive_by?: IUser;

    @IsNotEmpty({ message: "error_type" })
    reason_type?: TRANSFER_TYPE
}

export class ITranderProduct extends IProduct {
    @observable idUpdate?: number
    @observable expected_qty: ExpectedQuantity[] = []
    // @observable counting_unit_id?: number = undefined
    // @observable counting_unit_name?: string = undefined
    @observable isValidated?: boolean = undefined
    @observable error_quantity?: boolean = undefined
    @observable error_unit?: boolean = undefined
    constructor() {
        super()
        makeObservable(this);
    }
}
export class ExpectedQuantity {
    @observable qty?: number = undefined;
    @observable counting_unit_id?: number;
    @observable counting_unit_name?: string = undefined;
    constructor() {
        makeObservable(this);
    }
}
export class PackageModelExtend {
    @observable idUpdate?: number;
    @observable package_id?: number;
    @observable code?: string;
    @observable order_id?: number;
    @observable order_info?: IOrder = undefined;
    @observable package_info?: PackageModel = undefined;
    @observable products: ProductImportExtends[] = [];
    @observable isValidated: boolean = false;

    constructor() {
        makeObservable(this)
    }
}

export class CreateTransferModel {
    @observable id?: number;
    @observable code: string = '';
    @observable status_title: string = '';
    @observable created_by?: IUser = new IUser();
    @observable storekeeper?: IUser = new IUser();
    @observable created_at?: string;
    @observable status?: TRANSFER_STATUS = undefined;
    @observable from_warehouse?: IWarehouseAddress = undefined;
    @observable to_warehouse?: IWarehouseAddress = undefined;
    @observable transfer_date?: string = "";
    @observable packages: PackageModelExtend[] = []
    @observable receive_by?: IUser = new IUser()
    @observable isCheckValidate?: boolean = undefined;
    @observable reason_type?: TRANSFER_TYPE = undefined;
    @observable documents?: InventoryImportDocumentModel[] = [];
    @observable edit_document?: InventoryImportDocumentModel = undefined;
    @observable documents_selected?: InventoryImportDocumentModel[] = [];
    @observable file_documents?: File[] = [];
    @observable items : ITranderProduct [] = []
    constructor() {
        makeObservable(this);
    }

}