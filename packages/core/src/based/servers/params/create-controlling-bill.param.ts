import { IsNotEmpty, IsString, ValidateNested } from "class-validator";
import { makeObservable, observable } from "mobx";
import { ACTION_RECONCILIATION_TYPE, CheckBillDocument, ExportWarehouseModel, FEE_CHECK_BILL_STATUS, IUser, IWarehouseAddress, ShippingPartnerModel, TransportForControllDetailModel } from "../../../models";
import { IOrder } from "./order.param";


export class ValidateBasicInforInControllingBill {

    @ValidateNested()
    @IsNotEmpty({ message: 'error_controller' })
    controller?: IUser;

    @ValidateNested()
    @IsNotEmpty({ message: 'error_receiver' })
    receiver?: IUser;

    @IsString()
    @IsNotEmpty({ message: 'error_fee_check_at' })
    fee_check_at?: any;
}

export class validateSelectShippingPartnerInControllingBill {
    @ValidateNested()
    @IsNotEmpty({ message: 'error_select_shipping_partner' })
    shipping_partner?: ShippingPartnerModel;

    @IsNotEmpty({ message: 'eror_input_deliver' })
    deliver?: string;
}



export class BillOfLadingForControlModel extends TransportForControllDetailModel {
    export_lists_id?: number
    @observable isCheck: boolean = false
    @observable characteristics?: number[] = [];
    @observable ship_vendor_pack_characteristic?: number[] = []
    @observable controlling_results_status: ACTION_RECONCILIATION_TYPE = ACTION_RECONCILIATION_TYPE.DEFAULT
    @observable ship_vendor_specification_id?: number = undefined
    @observable ship_vendor_specification_name?: string = ""
    @observable ship_vendor_weight?: number = 0
    @observable ship_vendor_long?: number = 0
    @observable ship_vendor_width?: number = 0
    @observable ship_vendor_height?: number = 0
    @observable ship_vendor_fee?: number = 0
    @observable shipping_address_to?: string = ""
    @observable shipping_address_from?: string = ""
    @observable delivery_status?: string = ""
    @observable errorFullfill?: string = undefined
    @observable errorContrllingAction?: string = undefined
    constructor() {
        super()
        makeObservable(this)
    }
}

export class OrderNeedToBeChecked extends IOrder {
    @observable bill_of_lading: BillOfLadingForControlModel[] = []

    constructor() {
        super()
        makeObservable(this)
    }
}

export class TransportINforImportFromExcell {
    fileUploadId?: number
    transportCode?: string
    packageCode?: string
    orderCode?: string
    shipping_address_from?: string
    shipping_address_to?: string
    specification?: string
    weight?: string
    length?: string
    width?: string
    height?: string
    fee?: string
    status?: string
}


export class ControllingBillData {
    //  swwith view mode
    @observable isShowOrderTreeView = true
    @observable isShowControllingBilView = true

    @observable id?: number;
    @observable step?: FEE_CHECK_BILL_STATUS = FEE_CHECK_BILL_STATUS.STATUS_NEW;
    @observable code?: string;
    @observable created_by: IUser = new IUser();
    @observable warehouse: IWarehouseAddress = {};
    @observable controller?: IUser = new IUser();
    @observable receiver?: IUser = new IUser();
    @observable deliver?: string = "";
    @observable shipping_partner?: ShippingPartnerModel = undefined;
    @observable fee_check_at?: string = "";
    @observable created_at?: string = "";
    @observable attachments?: string = "";
    @observable lastest_update_at?: string;
    @observable export_bill_reference: ExportWarehouseModel[] = [];
    @observable file_documents?: File[] = [];
    @observable reconcilation_files?: CheckBillDocument[] = [];
    @observable confirm_documents?: boolean = false;
    @observable documents?: CheckBillDocument[] = [];
    @observable edit_document?: CheckBillDocument
    @observable documents_selected?: CheckBillDocument[] = []
    @observable dataOrder: OrderNeedToBeChecked[] = []
    @observable isSelectExportReference?: boolean = undefined
    @observable dataFirstRow?: any[] = [];
    @observable dataHeader: string[] = [];
    @observable dataImportFromExcell: TransportINforImportFromExcell[] = []

    // validate property
    @observable errorEmtyBillOfLading?: string = undefined
    @observable isCheckValidate: boolean = false

    constructor() {
        makeObservable(this)
    }

    get dataBillOfLading(): BillOfLadingForControlModel[] {
        let billOfLading: BillOfLadingForControlModel[] = [];
        for (let i = 0; i < this.dataOrder.length; i++) {
            if (this.dataOrder[i].bill_of_lading.length > 0) {
                this.dataOrder[i].bill_of_lading.forEach(el => {
                    let newBillOflading = { ...new BillOfLadingForControlModel(), ...el, order_info: this.dataOrder[i] }
                    billOfLading.push(newBillOflading)
                })
            }
        }
        return billOfLading
    }

    // set dataOrderPackageInClude(value: OrderNeedToBeChecked[]) {
    //     this.dataOrder = value
    // }
}