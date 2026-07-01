import { IsNotEmpty, IsOptional, IsPhoneNumber, IsString } from 'class-validator';
import { makeObservable, observable } from "mobx";
import moment from "moment";
import { v4 } from "uuid";
import { ActionScanRFIDType } from '../based/servers';
import { IProduct, IQuantityProduct, ITax } from "../based/servers/params/product.param";
import { CountingUnitQuantityModel } from "./counting-unit-model";
import { CustomerModel } from "./customer-model";
import { RFIDModel } from './rfid-model';

export enum QUICK_ACTION {
    ADD_SERVICE = 1,
    EXCHANGE_ACCOUNT_PAY = 2,
    DELETE_ALL_PRODUCT = 3,
    INFO_CUSTOMER = 4,
    VIEW_LIST_ORDER = 5,
    SHUTDOWN = 5,
    PRINT_BILL = 6,
    VIEW_REPORT = 7,
    ALL_ACTION = 8
}

export class ValidateAddNewCustomerAtPos {
    @IsString()
    @IsNotEmpty({ message: "err_name" })
    name?: string

    // @IsString()
    // @IsOptional()
    // @IsEmail({}, { message: "err_validate_email" })
    // email?: string;

    @IsString()
    @IsOptional()
    @IsPhoneNumber("VN", { message: "error_phone" })
    phone_number?: string;
}

export class PosTabModel {
    @observable id: string = v4();

    constructor() {
        makeObservable(this)
    }
}

export class POSProductExtend extends IProduct {
    @observable posQuantity: CountingUnitQuantityModel[] = [];
    @observable discount: number = 0;
    @observable taxes?: ITax[] = [];

    @observable storeAvailable: IQuantityProduct[] = []
    constructor() {
        super();
        makeObservable(this)
    }
}

export class POSOrderModel {
    @observable codePayment: string = "DH" + moment().format("YYYYMMDDHHmmss");
    @observable id?: string = undefined;
    @observable products: POSProductExtend[] = [];
    @observable productSellAuto: POSProductExtend[] = [];
    @observable customer_group_id: number = 0;
    @observable customer_group?: any = undefined;
    @observable customer?: CustomerModel = undefined;
    @observable discount: number = 0;
    @observable customerCash: number = 0;
    @observable payment_method_id?: number = undefined;
    @observable payment_method: any = undefined;
    @observable money_account_id?: number = undefined;
    @observable money_account: any = undefined;
    @observable check_export_bill?: boolean = false;
    @observable strQRCode?: string = '';
    @observable newCustomer?: CustomerModel = new CustomerModel();

    @observable dataTags: RFIDModel[] = [];
    @observable errorTags: boolean = false;
    @observable actionScan: ActionScanRFIDType = ActionScanRFIDType.NEW;

    constructor() {
        makeObservable(this)
    }


    get totalAmount() {
        let total = 0;
        this.products?.forEach(x => {
            x.posQuantity.map((y) => {
                total += Number(y.qty) * Number(y.price);
            })
        })
        return total;
    }

    get totalTax() {
        let total = 0;
        this.products?.forEach(x => {
            x.posQuantity.map((y) => {
                let totalPrice = Number(y.qty) * Number(y.price);
                x.taxes?.map((t) => {
                    total += Number(t.rate) * totalPrice / 100
                })
            })
        })
        return total;
    }

    get totalQuantity() {
        let total = 0;
        this.products?.forEach(x => {
            x.posQuantity.map((y) => {
                total += Number(y.qty);
            })
        })
        return total;
    }
    get totalPayment() {
        return this.totalAmount + this.totalTax - this.discount;
    }

    get totalCashback() {
        return this.customerCash - this.totalPayment;
    }
}
