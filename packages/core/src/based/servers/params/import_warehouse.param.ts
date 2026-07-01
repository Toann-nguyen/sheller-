import { IsInt, IsNotEmpty, ValidateNested } from 'class-validator';
import { makeObservable, observable } from "mobx";
import moment from "moment";
import { AddressModel, CustomerModel, ExportWarehouseModel, IMPORT_REFERENCE_TYPE, INVENTORY_IMPORT_STATUS, IUser, IWarehouseAddress, IngredientProductModel, InventoryImportDocumentModel, OrderWarehouseModel, PackageModel, REFERENCE_RETURN_TYPE, RETURN_OBJ_TYPE, ShippingPartnerModel, TRANSFER_TYPE, VendorModel, WAREHOUSE_PACKING_TYPE } from "../../../models";
import { IsOnlyDate } from '../../common';
import { IOrder } from './order.param';
import { ICountingUnit, IProduct, ITax } from "./product.param";

export enum IMPORT_TYPE {
    IMPORT_PERIODICAL = 1,
    TRANSITION = 2,
    IMPORT_ROLLBACK = 3,
    IMPORT_PACK = 4,
    OTHER = 6
}

export class CreateImportWarehouseInforObject {
    @ValidateNested()
    @IsNotEmpty({ message: "error_warehouse_manager" })
    storekeeper!: IUser;

    @ValidateNested()
    @IsNotEmpty({ message: "error_importer" })
    deliver_man!: IUser;

    @ValidateNested()
    @IsNotEmpty({ message: "error_warehouse_name" })
    warehouse!: IWarehouseAddress;

    @IsOnlyDate()
    imported_at?: any;
}


// export class ValidateArrayOfUnitprice {
//     @IsNotEmpty({ message: "eror_quality_enter" })
//     quality?: string

//     @IsArray()
//     @ValidateNested({ each: true })
//     @ArrayNotEmpty({ message: 'error_choose_products' })
//     real_quantity?: ValidateUnitPriceInProductRefPuchaseOrderStep1[];
// }

export class ValidateSelectVendorObject {
    @ValidateNested()
    @IsNotEmpty({ message: "error_vendor" })
    vendor?: VendorModel
}
export class ValidateSelectCustomerObject {
    @ValidateNested()
    @IsNotEmpty({ message: "error_eport_cutomer_not_choose" })
    return_by_customer_info?: CustomerModel
}

export class ValidateSelectShippingVendorObject {
    @ValidateNested()
    @IsNotEmpty({ message: "error_vendor" })
    return_by_shipping_vendor_info?: ShippingPartnerModel
}
export class ValidateSelectStaffObject {
    @ValidateNested()
    @IsNotEmpty({ message: "eror_select_staff" })
    return_by_user_info?: IUser
}

// export class ValidateFillQuality {
//     @IsNotEmpty({ message: "eror_quality_enter" })
//     quality?: string
// }

// export class ValidateFillQuantity {
//     @IsInt()
//     @Min(1, { message: 'error_qty_min' })
//     @IsNotEmpty({ message: 'error_expected_qty' })
//     quantity?: number;
// }

export class CreateImportDeliveryObject {
    @IsInt()
    @IsNotEmpty({ message: 'error_place_of_delivery' })
    delivery_receive_location_type?: number;
}

export class ValidateSelectReturnOjectType {
    @IsNotEmpty({ message: "error_select_return_obejct_type" })
    return_object_type?: RETURN_OBJ_TYPE;
}

export class ValidateSelectImportPurposeType {
    @IsNotEmpty({ message: "error_select_option_import" })
    type?: IMPORT_TYPE;
}

export class ValidateSeleRefReturnTypeObject {
    @IsNotEmpty({ message: "error_slect_ref_return_type" })
    reference_return_type?: REFERENCE_RETURN_TYPE;
}

// export class ValidateUnitAndQuantityRefByBill {
//     @IsInt()
//     @Min(1, { message: 'error_qty_min' })
//     @IsNotEmpty({ message: 'error_expected_qty' })
//     quantity?: number;

//     // @IsNotEmpty({ message: 'error_counting_unit' })
//     // unit?: ICountingUnit;
// }
// validate order purchase
// export class ValidateUnitPriceInProductRefPuchaseOrderStep1 {

//     @IsInt()
//     @Min(1, { message: 'error_qty_min' })
//     @IsNotEmpty({ message: 'error_expected_qty' })
//     quantity?: number;

//     @Min(1, { message: 'error_price_min' })
//     @IsNotEmpty({ message: 'error_import_price' })
//     price?: number;
// }

export class IQuantityCompound {
    @observable quantity?: number = 1;
    @observable unit?: ICountingUnit = undefined;
    @observable price?: number = 1;
    @observable value_total?: number = 1;
    @observable isValidated: boolean = false;

    @observable error_qty_min?: string = undefined
    @observable error_price_min?: string = undefined

    get totalAmount() {
        return Number(this?.price) * Number(this?.quantity);
    }
    constructor() {
        makeObservable(this)
    }
}

export class ProductImportExtends extends IProduct {
    id_update?: number = undefined;
    counting_unit_id?: number = undefined;
    purchase_order_list_id?: number = undefined;
    export_list_id?: number = undefined;
    transport_code?: string = undefined;
    order_id?: number = undefined;
    packing_list_id?: number = undefined;
    product_id?: number = undefined;
    package_id?: number = undefined;
    primary_expected_qty?: number = undefined
    counting_unit?: ICountingUnit = undefined;
    @observable expected_quantity: IQuantityCompound[] = [new IQuantityCompound()];
    @observable real_quanity: IQuantityCompound[] = [new IQuantityCompound()];
    @observable selected?: boolean = undefined;
    @observable return_quantity_items?: IQuantityCompound[] = [];
    @observable quality?: string = "";
    note?: string = undefined;
    @observable taxes: ITax[] = [new ITax()];
    @observable isValidated: boolean = false;
    @observable errorMinLength?: string = undefined;
    @observable errorNotMatchQuantity?: string = undefined;
    @observable erorrQuality?: string = undefined;

    get totalUnitReal() {
        return this?.real_quanity?.map(x => Number(x.totalAmount)).reduce((partialSum, a) => partialSum + a, 0);
    }
    get totalTaxReal() {
        if (this?.taxes?.length > 0) {
            return this?.taxes?.map(x => Number(x?.rate) * Number(this.totalUnitReal) / 100).reduce((partialSum, a) => partialSum + a, 0);
        }
        return 0;
    }
    get totalUnitExpected() {
        return this?.expected_quantity?.map(x => Number(x.totalAmount)).reduce((partialSum, a) => partialSum + a, 0);
    }
    get totalTaxExpected() {
        if (this?.taxes?.length > 0) {
            return this?.taxes?.map(x => Number(x?.rate) * Number(this.totalUnitExpected) / 100).reduce((partialSum, a) => partialSum + a, 0);
        }
        return 0;
    }
    constructor() {
        super();
        makeObservable(this);
    }

}

export class PackageImportExtend extends PackageModel {
    id_update?: number = undefined;
    @observable selected?: boolean = undefined;
    packing_list_id?: number;
    export_list_id?: number;
    package_id?: number;
    package_info?: PackageModel = undefined;
    @observable quality?: string = "";
    @observable isValidated: boolean = false;
    @observable erorrQuality?: string = undefined;

    constructor() {
        super()
        makeObservable(this);
    }
}

export class OrderWarehouseModelExtend extends OrderWarehouseModel {
    @observable type_temp?: 'other';
    @observable products: ProductImportExtends[] = [];
    packages?: never
    @observable isValidated: boolean = false;


    get totalAmountReal() {
        return this.products.map(x => x.totalUnitReal).reduce((partialSum, a) => partialSum + a, 0);
    }
    get totalTaxesReal() {
        return this.products.map(x => x.totalTaxReal).reduce((partialSum, a) => partialSum + a, 0);
    }
    get totalAmountExpected() {
        return this.products.map(x => x.totalUnitExpected).reduce((partialSum, a) => partialSum + a, 0);
    }
    get totalTaxesExprected() {
        return this.products.map(x => x.totalTaxExpected).reduce((partialSum, a) => partialSum + a, 0);
    }
    constructor() {
        super();
        makeObservable(this)
    }
}

export class ExportWarehouseModelExtend extends ExportWarehouseModel {
    type_temp?: 'other';
    @observable products: ProductImportExtends[] = [];
    @observable packages?: PackageImportExtend[] = [];
    @observable rollback_item_refund?: OrderImportwahouseWidthSaleProduct | ExportWarehouseModelExtend | PackageWarehouseModelExtend;
    constructor() {
        super();
        makeObservable(this)
    }
}
export class PackingWarehouseModelExtend {
    type_temp?: 'other';
    id?: number;
    code?: string;
    created_at?: string;
    created_by?: IUser
    due_date?: string;
    packing_at?: string;
    @observable packages: PackageImportExtend[] = [];
    @observable products: ProductImportExtends[] = [];
    @observable isValidated: boolean = false;
    reason_type?: WAREHOUSE_PACKING_TYPE = undefined;
    constructor() {
        makeObservable(this)
    }
}

export class OrderImportwahouseWidthSaleProduct extends IOrder {
    @observable products: ProductImportExtends[] = [];
    @observable rollback_item_refund?: OrderImportwahouseWidthSaleProduct | ExportWarehouseModelExtend | PackageWarehouseModelExtend;
    packages?: never
    constructor() {
        super();
        makeObservable(this)
    }
}
export class PackageWarehouseModelExtend {
    id?: number;
    packing_lists_id?: number;
    packing_by?: { shortcut_role?: string, text?: string, id?: string };
    code?: string;
    package_code?: string
    package_id?: number
    transport_id?: number
    ship_vendor?: ShippingPartnerModel
    created_at?: string
    width?: string;
    height?: string;
    long?: string;
    weight?: string;
    transport_code?: string;
    ship_vendor_code?: string;
    order_id?: number;
    order_info?: IOrder;
    warehouse?: IWarehouseAddress;
    shipping_address?: AddressModel = undefined;
    @observable products: (ProductImportExtends & IngredientProductModel)[] = [];
    @observable rollback_item_refund?: OrderImportwahouseWidthSaleProduct | ExportWarehouseModelExtend | PackageWarehouseModelExtend;
    packages?: never
    constructor() {
        makeObservable(this)
    }
}
export class CreateImprotWarehouseModel {
    // switch view mode
    @observable isShowListView = true;

    @observable id?: number;
    @observable step?: INVENTORY_IMPORT_STATUS = INVENTORY_IMPORT_STATUS.STATUS_NEW;
    @observable stepTab?: number = 1;
    @observable code?: string;
    @observable storekeeper: IUser = new IUser();
    @observable deliver_man: IUser = new IUser();
    @observable created_by: IUser = new IUser();
    @observable warehouse: IWarehouseAddress = {};
    @observable transfer_type?: TRANSFER_TYPE = undefined;
    @observable importer: IUser = new IUser();
    @observable imported_at?: string;
    @observable created_at: string = moment().toString();
    @observable vendor?: VendorModel = undefined;
    @observable reference_type?: IMPORT_REFERENCE_TYPE[] = [];
    @observable ref_purchase_order_lists?: [] = [];
    @observable delivery_receive_location_type?: number = undefined;
    @observable delivery_receive_location?: string = undefined;
    @observable is_only_vendor?: boolean = false;
    @observable file_product?: File = undefined;
    @observable file_documents?: File[] = [];
    @observable confirm_documents?: boolean = false;
    @observable isConfirmFinish?: boolean = false;
    @observable edit_document?: InventoryImportDocumentModel = undefined;
    @observable documents_selected?: InventoryImportDocumentModel[] = [];
    @observable isCheckValidate: boolean = false;
    @observable type?: IMPORT_TYPE = undefined;
    @observable packing_reason_type?: WAREHOUSE_PACKING_TYPE = undefined;
    @observable purchase_order_lists: OrderWarehouseModelExtend[] = [];
    @observable export_list?: ExportWarehouseModelExtend[] = [];
    @observable rollback_ref_export_list?: ExportWarehouseModelExtend[] = [];
    @observable order_list?: OrderImportwahouseWidthSaleProduct[] = [];
    @observable packing_bill_list?: PackingWarehouseModelExtend[] = [];
    @observable package_list?: PackageWarehouseModelExtend[] = [];
    @observable tramsport_code_list?: PackageWarehouseModelExtend[] = [];
    @observable onlyWithRefExportBill?: boolean = false;
    @observable onlyWithRefPurchaseOrderBill?: boolean = false;
    @observable onlyWithRefPackingBill?: boolean = false;
    @observable return_object_type?: RETURN_OBJ_TYPE = undefined;
    @observable reference_return_type?: REFERENCE_RETURN_TYPE = undefined;
    @observable return_by_shipping_vendor_id?: number = undefined;
    @observable return_by_shipping_vendor_info?: ShippingPartnerModel = undefined;
    @observable return_by_user_id?: number = undefined;
    @observable return_by_user_info?: IUser = undefined;
    @observable return_by_customer_id?: number = undefined;
    @observable return_by_customer_info?: CustomerModel = undefined;
    @observable customer_switch_type?: "lead" | "customer" = undefined;
    @observable documents?: InventoryImportDocumentModel[] = [];

    constructor(json?: CreateImprotWarehouseModel) {
        if (json)
            Object.assign(this, json);
        makeObservable(this)
    }

    get getpackageForProductViewMode(): PackageImportExtend[] {
        let packageTemps: PackageImportExtend[] = [];
        {
            this.type === IMPORT_TYPE.IMPORT_PACK && this.packing_reason_type === WAREHOUSE_PACKING_TYPE.ORDER &&
                this?.packing_bill_list?.forEach(element => {
                    if (element.packages) {
                        packageTemps = [...packageTemps, ...element.packages];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.TRANSITION && this.transfer_type === TRANSFER_TYPE.PACKAGE &&
                this?.export_list?.forEach(element => {
                    if (element.packages) {
                        packageTemps = [...packageTemps, ...element.packages];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_ROLLBACK && this.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL &&
                this?.rollback_ref_export_list?.forEach(element => {
                    if (element.packages) {
                        packageTemps = [...packageTemps, ...element.packages];
                    }
                });
        }
        return packageTemps
    }

    get getProductForProductViewMmode(): ProductImportExtends[] {
        let productTemps: ProductImportExtends[] = [];
        {
            this.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
                this?.purchase_order_lists?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_PACK && (this.packing_reason_type === WAREHOUSE_PACKING_TYPE.COMBO || this.packing_reason_type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) &&
                this?.packing_bill_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.TRANSITION &&
                this?.export_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_ROLLBACK && this.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER &&
                this?.order_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_ROLLBACK && this.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE &&
                this?.tramsport_code_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_ROLLBACK && this.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE &&
                this?.package_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_ROLLBACK && this.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL &&
                this?.rollback_ref_export_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        let deepCopyProduct = JSON.parse(JSON.stringify(productTemps));
        return this.removeDuplicateItem(deepCopyProduct)
    }

    get getProductForPrintView(): ProductImportExtends[] {
        let productTemps: ProductImportExtends[] = [];
        {
            this.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
                this?.purchase_order_lists?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_PACK && (this.packing_reason_type === WAREHOUSE_PACKING_TYPE.COMBO || this.packing_reason_type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) &&
                this?.packing_bill_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.TRANSITION &&
                this?.export_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_ROLLBACK && this.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER &&
                this?.order_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_ROLLBACK && this.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE &&
                this?.tramsport_code_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_ROLLBACK && this.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE &&
                this?.package_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        {
            this.type === IMPORT_TYPE.IMPORT_ROLLBACK && this.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL &&
                this?.rollback_ref_export_list?.forEach(element => {
                    if (element.products) {
                        productTemps = [...productTemps, ...element.products];
                    }
                });
        }
        return productTemps
    }

    removeDuplicateItem(deepCopyProduct: ProductImportExtends[]): ProductImportExtends[] {
        let productRemoveDuplication: ProductImportExtends[] = [];
        for (let product of deepCopyProduct) {
            let productExist = productRemoveDuplication.find(x => x.sku === product.sku);
            if (productExist) {
                if (productExist.return_quantity_items && productExist.return_quantity_items?.length > 0) {
                    product.return_quantity_items?.forEach(el => {
                        let itemExist = productExist?.return_quantity_items?.find(x => x.unit?.id === el.unit?.id);
                        if (itemExist) {
                            itemExist!.quantity = Number(itemExist?.quantity) + Number(el.quantity)
                        } else {
                            productExist!.return_quantity_items = [...productExist?.return_quantity_items || [], el]
                        }
                    })
                }
                product.expected_quantity?.forEach(el => {
                    let itemExist = productExist?.expected_quantity?.find(x => x.unit?.id === el.unit?.id);
                    if (itemExist) {
                        itemExist!.quantity = Number(itemExist?.quantity) + Number(el.quantity)
                    } else {
                        productExist!.expected_quantity = [...productExist?.expected_quantity || [], el]
                    }
                })
                product.real_quanity?.forEach(el => {
                    let itemExist = productExist?.real_quanity?.find(x => x.unit?.id === el.unit?.id);
                    if (itemExist) {
                        itemExist!.quantity = Number(itemExist?.quantity) + Number(el.quantity)
                    } else {
                        productExist!.real_quanity = [...productExist?.real_quanity || [], el]
                    }
                })
            } else {
                productRemoveDuplication = [...productRemoveDuplication, product]
            }
        }
        return productRemoveDuplication;
    }
    get totalProductAmount() {
        if (this.step == INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return this.purchase_order_lists.map(x => x.totalAmountExpected).reduce((partialSum, a) => partialSum + a, 0);
        }
        if (this.step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS || this.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
            return this.purchase_order_lists.map(x => x.totalAmountReal).reduce((partialSum, a) => partialSum + a, 0);
        }
        return 0
    }
    get totalProductTax() {
        if (this.step == INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return this.purchase_order_lists.map(x => x.totalTaxesExprected).reduce((partialSum, a) => partialSum + a, 0);
        }
        if (this.step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS || this.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
            return this.purchase_order_lists.map(x => x.totalTaxesReal).reduce((partialSum, a) => partialSum + a, 0);
        }
        return 0
    }
    get totalProductPayment() {
        return Number(this.totalProductTax) + Number(this.totalProductAmount);
    }
}

export class PrintImportWarehouseSetting {
    @observable is_logo: boolean = true;
    @observable is_barcode: boolean = true;
    @observable is_address_receiving: boolean = true;
    @observable is_phone_receiving: boolean = true;
    @observable is_fax_receiving: boolean = true;
    @observable is_representative_receiving: boolean = true;
    @observable is_address_delivering: boolean = true;
    @observable is_phone_delivering: boolean = true;
    @observable is_fax_delivering: boolean = true;
    @observable is_representative_delivering: boolean = true;
    @observable is_director_signature: boolean = true;
    @observable is_accountant_signature: boolean = true;
    @observable quantity?: string;
    @observable quality?: string;

    constructor() {
        makeObservable(this)
    }
}
