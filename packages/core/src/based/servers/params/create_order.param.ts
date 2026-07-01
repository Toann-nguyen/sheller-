import { ArrayMinSize, ArrayNotEmpty, IsArray, IsInt, IsNotEmpty, IsString, Min, ValidateNested } from "class-validator";
import { makeObservable, observable } from "mobx";
import moment from "moment";
import { IUser, IWarehouseAddress, VendorModel } from "../../../models";
import { IsOnlyDate } from "../../common";
import { ICountingUnit, IProduct, ITax } from "./product.param";

export class CreateOrderWarehouseInforObject {
    @ValidateNested()
    @IsNotEmpty({ message: "error_order_by" })
    order_by?: IUser;

    @ValidateNested()
    @IsNotEmpty({ message: "error_warehouse" })
    warehouse?: IWarehouseAddress;

    @IsOnlyDate()
    imported_at?: any;

    @IsString()
    @IsNotEmpty({ message: "error_reason" })
    reason?: string
}

export class ValidateProductOrderWarehouse {
    @IsArray()
    @ValidateNested({ each: true })
    @ArrayNotEmpty({ message: 'error_choose_products' })
    @ArrayMinSize(0, { message: 'error_choose_products' })
    products?: ProductModel[];
}

export class ValidateVendorOrderWarehouse {
    @ValidateNested()
    @IsNotEmpty({ message: "error_vendor" })
    vendors?: VendorModel;
}

export class ValidateItemProductOrderWarehouse {
    @IsInt()
    @Min(1, { message: 'error_expected_qty' })
    @IsNotEmpty({ message: 'error_expected_qty' })
    expected_qty?: number;

    @IsInt()
    @IsNotEmpty({ message: 'error_import_price' })
    @Min(1, { message: 'error_import_price' })
    import_price?: number;
}

export enum ORDER_WAREHOUSE_STATUS {
    STATUS_NEW = 1,
    STATUS_FINISHED = 3,
    STATUS_CANCELED = 4,
    STATUS_DRAFT = 5,
}

export class CreateOrderWarehouseModel {
    @observable id?: number;
    @observable code?: string;
    @observable created_by?: IUser = undefined;
    @observable order_by?: IUser = undefined;
    @observable warehouse?: IWarehouseAddress = undefined;
    @observable imported_at?: moment.Moment = undefined;
    @observable created_at: moment.Moment = moment();
    @observable reason?: string = undefined;
    @observable ref_inventory_import_lists: [] = [];
    @observable linked_inventory_import_lists: any[] = [];
    @observable products: ProductModel[] = [];
    @observable status: number = ORDER_WAREHOUSE_STATUS.STATUS_NEW;
    @observable isCheckValidate: boolean = false;

    constructor(json?: CreateOrderWarehouseModel) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }

    get totalAmount() {
        return this?.products?.map(x => x.total_unit).reduce((partialSum, a) => partialSum + a, 0);
    }
    get totalTaxes() {
        return this?.products?.map(x => x.total_taxe_value).reduce((partialSum, a) => partialSum + a, 0);
    }
    get totalAllProduct() {
        return Number(this.totalAmount) + Number(this.totalTaxes);
    }
}

export class CountingUnitModel {
    @observable counting_unit?: ICountingUnit;
    @observable expected_qty?: number = 0;
    @observable quantity_reality?: number = undefined;
    @observable import_price?: number = 0;
    @observable note?: string = undefined;
    @observable quality_status?: number = undefined;
    @observable isValidated?: boolean = false;

    get total_amount() {
        return Number(this?.import_price) * Number(this?.expected_qty);
    }
    constructor() {
        makeObservable(this)
    }
}

export class ProductModel extends IProduct {
    @observable idItemUpdate?: number = undefined;
    @observable vendors: VendorModel | undefined = undefined
    @observable unit: CountingUnitModel[] = [new CountingUnitModel()];
    @observable taxes: ITax[] = [];
    @observable purchase_code?: string = undefined;
    @observable isValidated: boolean = false;
    get total_unit() {
        return this?.unit?.map(x => Number(x.import_price) * Number(x.expected_qty)).reduce((partialSum, a) => partialSum + a, 0);
    }
    get total_taxe_value() {
        if (this?.taxes?.length > 0) {
            return this?.taxes?.map(x => Number(x?.rate) * Number(this.total_unit) / 100).reduce((partialSum, a) => partialSum + a, 0);
        }
        return 0;
    }

    constructor() {
        super();
        makeObservable(this)
    }
}