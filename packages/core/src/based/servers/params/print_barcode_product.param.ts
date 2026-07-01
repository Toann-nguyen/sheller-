import { makeObservable, observable } from "mobx";
import { IWarehouseAddress } from "../../../models";
import { IProduct, ObjectNameSettingPrice } from "./product.param";


export class ItemPrintProducts {
    id?: number
    @observable product?: IProduct = new IProduct();
    @observable tem_qty: number = 0;
    @observable price?: number = 0;
    @observable err_qty?: string = undefined;
    @observable err_price?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}

export enum PAPER_SIZE {
    TEMPALTE_2_OPTION_1 = 1,
    TEMPALTE_2_OPTION_2 = 2,
    TEMPALTE_3_OPTION_1 = 3,
    TEMPALTE_A4_NO_138 = 4,
    TEMPALTE_A4_NO_146 = 5,
    TEMPALTE_A5_NO_108 = 6,
}

export class PrintBarcodeProducts {
    @observable price_apply?: ObjectNameSettingPrice = new ObjectNameSettingPrice();
    @observable owarehouse_id?: number = undefined;
    @observable owarehouse?: IWarehouseAddress = undefined;
    @observable products: ItemPrintProducts[] = [];
    @observable type_paper?: PAPER_SIZE = PAPER_SIZE.TEMPALTE_2_OPTION_1;
    @observable is_name?: boolean = true;
    @observable is_barcode?: boolean = true;
    @observable is_price?: boolean = true;
    @observable is_show_type?: boolean = true;
    @observable err_product?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}