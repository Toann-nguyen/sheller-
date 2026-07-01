import { IsNotEmpty, ValidateNested } from 'class-validator';
import { makeObservable, observable } from 'mobx';
import { IUser, IWarehouseAddress, InventoryImportDocumentModel, ManageUnitModel, PackageModel, TRANSFER_TYPE, TransferModel, WarehouseLocationModel } from '../../../models';
import { IsOnlyDate } from '../../common';
import { IOrder } from './order.param';
import { ICountingUnit, IProduct } from './product.param';

export class InventoryInforObject {
    @ValidateNested()
    @IsNotEmpty({ message: "error_warehouse_manager" })
    storekeeper!: IUser;

    @ValidateNested()
    @IsNotEmpty({ message: "error_checker" })
    checking_by!: IUser;

    @ValidateNested()
    @IsNotEmpty({ message: "error_warehouse_name" })
    warehouse!: IWarehouseAddress;

    @IsOnlyDate()
    due_date?: any;
}

export enum INVENTORY_TYPE {
    CHECK_PRODUCT = 1,
    CHECK_ORDER = 2,
    CHECK_TRANSITION = 3
}

export enum INVENTORY_OPTION_TYPE {
    BY_PRODUCT = 1,
    BY_POSITION = 2
}

export enum INVENTORY_STATUS {
    STATUS_NEW = 1,
    STATUS_IN_PROGRESS = 2,
    STATUS_FINISHED = 3,
    STATUS_CANCELED = 4,
    STATUS_DRAFT = 5
}


export enum PROCESSING_SOLUTION {
    UPDATE_BY_REAL_RESULT = 0,
    NEW_LOCATION = 1,
    REARRENGMENT = 2,
    OTHER = 3,
}

export enum PROCESSING_STATUS {
    UN_CHECK = 2,
    CHECKING = 0,
    COMPLETE = 1,
}

export class IQuantityModel {
    @observable quantity?: number = 0;
    @observable unit?: ICountingUnit = undefined;
    @observable isValidated: boolean = false;
    constructor() {
        makeObservable(this)
    }
}

export class IPositionModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable quantity?: string = '';
    @observable quantitiesCombo?: IQuantityModel[] = [new IQuantityModel()];
    @observable units?: ManageUnitModel = undefined;
    @observable errorCheckQuantity?: string = undefined
    @observable errorrChekingPosition?: string = undefined
    @observable errorrChekingUnits?: string = undefined
    constructor() {
        makeObservable(this)
    }
}
export class HistoryQuantity {
    id?: number;
    name?: string;
    qty?: number;
    unit?: ManageUnitModel;
}

export class Solution {
    quantity?: string = "overtide"
    quality?: string = "overtide"
    position?: string = "overtide"
}

export class HistoryUpdate {
    warehouse_name?: string
    last_update?: string = ""
    recent_update_quality?: string = ''
    recent_update_quantitty?: HistoryQuantity[] = []
    recent_update_position?: IPositionModel[] = []
    // counting_unit?: ManageUnitModel
}

export class InventoryProductModel extends IProduct {
    @observable id_update?: number;
    @observable selected?: boolean = false;
    @observable isNotFound?: boolean = false;
    @observable isChosePosition?: number = 0;
    @observable quality?: string = '';
    @observable processing_status?: PROCESSING_STATUS = undefined;
    @observable order_id?: number = undefined
    @observable stock_transfer_list_id?: number = undefined
    @observable warehouse_block_id?: number = undefined
    // @observable quantities: IQuantityModel[] = [new IQuantityModel()]
    @observable positions: IPositionModel[] = []
    @observable expected_quantity: IQuantityModel[] = []
    @observable system_quantity?: IQuantityModel[] = []
    @observable package_info?: PackageModel = new PackageModel()
    @observable real_qty_checking: IQuantityModel[] = [new IQuantityModel()]
    @observable viewHistory?: HistoryUpdate = {
        warehouse_name: "Default Warehouse",
        last_update: "2022-01-01",
        recent_update_quality: "Default Quality",
        recent_update_quantitty: [{
            id: 1,
            name: "THANH123",
            qty: 10,
            unit: {
                id: 1,
                name: "CHIEC",
            },
        }],
        recent_update_position: [{
            id: 1,
            name: "THANH123",
            quantity: "10",
            quantitiesCombo: [],
            units: {
                id: 1,
                name: "chiec"
            },
            errorCheckQuantity: "",
            errorrChekingPosition: "",
            errorrChekingUnits: ""
        }],
    }
    @observable error_checking?: boolean = undefined
    @observable error_check_position?: string = undefined
    @observable error_check_result?: string = undefined
    @observable error_check_quality?: string = undefined
    constructor() {
        super()
        makeObservable(this);
    }
}

export class InventoryPackageExtend extends PackageModel {
    id_update?: number = undefined;
    @observable isChosePosition?: number = 0;
    @observable position?: { id: number, name: string } = undefined;
    @observable selected?: boolean = undefined;
    stock_transfer_list_id?: number;
    package_id?: number;
    package_info?: PackageModel = undefined;
    @observable quality?: string = "";
    @observable isValidated: boolean = false;
    @observable error_check_position?: string = undefined
    @observable error_check_quality?: string = undefined
    @observable viewHistory?: HistoryUpdate = {
        warehouse_name: "Default Warehouse",
        last_update: "2022-01-01",
        recent_update_quality: "Default Quality",
        recent_update_quantitty: [{
            id: 1,
            name: "THANH123",
            qty: 10,
            unit: {
                id: 1,
                name: "CHIEC",
            },
        }],
        recent_update_position: [{
            id: 1,
            name: "THANH123",
            quantity: "10",
            quantitiesCombo: [],
            units: {
                id: 1,
                name: "chiec"
            },
            errorCheckQuantity: "",
            errorrChekingPosition: "",
            errorrChekingUnits: ""
        }],
    }

    constructor() {
        super()
        makeObservable(this);
    }
}

export class InventoryPositionModel extends WarehouseLocationModel {
    @observable products?: InventoryProductModel[] = []
    constructor() {
        super()
        makeObservable(this);
    }
}
export class InventoryOrderModel extends IOrder {
    @observable products?: InventoryProductModel[] = [];
    packages?: never
    constructor() {
        super()
        makeObservable(this);
    }
}
export class InventoryTransitBillModel extends TransferModel {
    @observable products?: InventoryProductModel[] = [];
    @observable packages?: InventoryPackageExtend[] = [];
    constructor() {
        super()
        makeObservable(this);
    }
}
export class CreateInventoryModel {
    // view mode
    @observable isShowProduct?: boolean = false

    @observable id?: number;
    @observable isCheckValidate?: boolean = false;
    @observable step: number = INVENTORY_STATUS.STATUS_NEW;
    @observable code: string = '';
    @observable status_title?: string = '';
    @observable barcode_url?: string = '';
    @observable created_by: IUser = new IUser();
    @observable created_at: string = "";
    @observable storekeeper: IUser = new IUser();
    @observable warehouse: IWarehouseAddress = {};
    @observable checking_by: IUser = new IUser();
    @observable due_date?: string = ""
    @observable products: InventoryProductModel[] = []
    @observable transit_bill: InventoryTransitBillModel[] = []
    @observable transfer_type: TRANSFER_TYPE = TRANSFER_TYPE.PRODUCT
    @observable positions: InventoryPositionModel[] = []
    @observable orders: InventoryOrderModel[] = []
    @observable referece_type?: INVENTORY_TYPE = undefined
    @observable option_type?: INVENTORY_OPTION_TYPE = undefined
    @observable file_product?: File = undefined;
    @observable file_documents?: File[] = [];
    @observable edit_document?: InventoryImportDocumentModel = undefined;
    @observable documents_selected?: InventoryImportDocumentModel[] = [];
    @observable documents?: InventoryImportDocumentModel[] = [];
    @observable confirm_documents?: boolean = false;

    constructor() {
        makeObservable(this);
    }

    get getProductForProductViewMmode(): InventoryProductModel[] {
        let productTemps: InventoryProductModel[] = [];
        {
            this.referece_type === INVENTORY_TYPE.CHECK_PRODUCT && this.option_type === INVENTORY_OPTION_TYPE.BY_POSITION
            this?.positions?.forEach(element => {
                if (element.products) {
                    productTemps = [...productTemps, ...element.products];
                }
            });
        }
        {
            this.referece_type === INVENTORY_TYPE.CHECK_ORDER
            this?.orders?.forEach(element => {
                if (element.products) {
                    productTemps = [...productTemps, ...element.products];
                }
            });
        }
        {
            this.referece_type === INVENTORY_TYPE.CHECK_TRANSITION &&
                this?.transit_bill?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        let deepCopyProduct = JSON.parse(JSON.stringify(productTemps));
        return this.removeDuplicateItem(deepCopyProduct)
    }

    get packageForOnlyShowPackageMode(): InventoryPackageExtend[] {
        let packageTemp: InventoryPackageExtend[] = [];
        {
            this.referece_type === INVENTORY_TYPE.CHECK_TRANSITION &&
                this?.transit_bill?.forEach(element => {
                    if (element.packages) {
                        packageTemp = [...packageTemp, ...element.packages];
                    }
                });
        }
        return packageTemp
    }

    removeDuplicateItem(deepCopyProduct: InventoryProductModel[]): InventoryProductModel[] {
        let productRemoveDuplication: InventoryProductModel[] = [];
        for (let product of deepCopyProduct) {
            let productExist = productRemoveDuplication.find(x => x.sku === product.sku);
            if (productExist) {
                product.expected_quantity?.forEach(el => {
                    let itemExist = productExist?.expected_quantity?.find(x => x.unit?.id === el.unit?.id);
                    if (itemExist) {
                        itemExist!.quantity = Number(itemExist?.quantity) + Number(el.quantity)
                    } else {
                        productExist!.expected_quantity = [...productExist?.expected_quantity || [], el]
                    }
                })
                product.real_qty_checking.forEach(el => {
                    let itemExist = productExist?.real_qty_checking?.find(x => x.unit?.id === el.unit?.id);
                    if (itemExist) {
                        itemExist!.quantity = Number(itemExist?.quantity) + Number(el.quantity)
                    } else {
                        productExist!.real_qty_checking = [...productExist?.real_qty_checking || [], el]
                    }
                })
            } else {
                productRemoveDuplication = [...productRemoveDuplication, product]
            }
        }
        return productRemoveDuplication;
    }

}