import { makeObservable, observable } from "mobx";
import moment from "moment";
import { AddressModel, CountingUnitQuantityModel, IUser, IWarehouseAddress, InventoryImportDocumentModel, PackingRequirementsWarehouseModel } from "../../../models";
import { PACKING_WAREHOUSE_STATUS, WAREHOUSE_PACKING_TYPE } from "../../../models/warehouse-packing-model";
import { useCoreStores } from "../../../stores";
import { WarehouseAPI } from "../api";
import { IOrder, ISaleOrderItem } from "./order.param";
import { ICountingUnit, IProduct } from "./product.param";
export enum PackingStatus {
    STATUS_NEW = 1,
    STATUS_IN_PROGRESS = 2,
    STATUS_COMPLETED = 3,
    STATUS_CANCELED = 4,
    STATUS_DRAFT = 5
}

export enum PACKAGE_REFERENCE_TYPE {
    COMBO = 1,
    OTHER = 2,
}
export class ConfigPackageModel {
    id_template?: number = undefined;
    name?: number = undefined;
    specifications?: any = undefined;
    material?: any = undefined;
    long?: number = undefined;
    width?: number = undefined;
    height?: number = undefined;
    weight?: number | string = undefined;
    note?: string = undefined;
}
export class PackingPackageModel {
    @observable id?: number = undefined;
    @observable code?: string = undefined;
    @observable order_id?: number = undefined;
    @observable products: SaleOrderItemExtend[] = [];
    @observable config?: ConfigPackageModel = undefined;
    @observable shipping_address?: AddressModel = undefined;
    @observable ship_vendor_code?: string = undefined;
    @observable packing_status: PackingStatus = PackingStatus.STATUS_NEW;
    @observable selected: boolean = false;
    @observable isValidated: boolean = false;
    constructor() {
        makeObservable(this);
    }

    qtyUnitPacking(productId, unit_id) {
        let product = this.products.find(x => x.product_id === productId);
        let unitQty = product?.qty_packing.find(x => x.counting_unit_id === unit_id);
        return unitQty?.qty;
    }
}
export class PackingOrderExtends extends IOrder {
    sales_order_items?: SaleOrderItemExtend[] | undefined = undefined
    @observable selected: boolean = false;
    constructor() {
        super();
        makeObservable(this);
    }
}

export class SaleOrderItemExtend extends ISaleOrderItem {
    real_qty?: CountingUnitQuantityModel[] = []
    quality?: string = undefined;
    selected?: boolean = false;
    id_update?: number = undefined;
    qty_packed: CountingUnitQuantityModel[] = []
    qty_packing: CountingUnitQuantityModel[] = []
    qty_in_pack: CountingUnitQuantityModel[] = []
    isValidated: boolean = false;
}
export class ConfigPackingComboModel {
    id_template?: number = undefined;
    name?: string = undefined;
    specifications?: any = undefined;
    material?: any = undefined;
    long?: number = undefined;
    width?: number = undefined;
    height?: number = undefined;
    weight?: number = undefined;
    note?: string = undefined;
}

export class ProductComBoExtends extends IProduct {
    @observable idUpdate?: number;
    @observable config?: ConfigPackageModel = undefined;
    @observable qty_product: Quantity[] = [];
    @observable quality?: string = undefined;
    @observable selected?: boolean = false;
    @observable ingredient_products: ProductInCombo[] = [];
    @observable packing_status: PackingStatus = PackingStatus.STATUS_NEW;
    @observable quantity_packed?: number = undefined;
    @observable isValidated: boolean = false;
    constructor() {
        super();
        makeObservable(this);
    }
}

export class ProductInCombo {
    product_id?: number = undefined;
    product_name?: string = undefined;
    product_sku?: string = undefined;
    image_ids?: number[] = []
    product_barcode?: string = undefined;
    quantity: Quantity[] = []
    expected_qty: Quantity[] = []
    counting_units?: ICountingUnit[];
    real_qty: Quantity[] = [];
    quality?: string = undefined;
    selected?: boolean = undefined;
    isValidated?: boolean = false;
    ingredient_qty?: number = undefined;

}
export class Quantity {
    @observable qty?: number = undefined;
    @observable counting_unit_id?: number;
    @observable counting_unit_name?: string = undefined;
    constructor() {
        makeObservable(this);
    }
}
export class ComBoPackingSelected extends PackingRequirementsWarehouseModel {
    id?: number = undefined;
    @observable products: ProductComBoExtends[] = [];
    @observable type_temp?: "other" = undefined;
}

export class NewProductPacking {
    @observable id?: number = undefined;
    @observable code?: string = undefined;
    @observable created_at?: string = undefined;
    @observable products: NewProductExtends[] = [];
    @observable type_temp?: "other" = undefined;
}


export class NewProductExtends extends IProduct {
    @observable idUpdate?: number;
    @observable config?: ConfigPackageModel = undefined;
    @observable qty_product: Quantity[] = []
    @observable real_quantity?: number = undefined;
    @observable quality?: string = undefined;
    @observable selected?: boolean = false;
    @observable ingredient_products: ProductInCombo[] = [];
    @observable packing_status: PackingStatus = PackingStatus.STATUS_NEW;
    @observable quantity_packed?: number = undefined;
    @observable isValidated: boolean = false;
    constructor() {
        super();
        makeObservable(this);
    }
}

export class CreatePackingWarehouseModel {
    @observable isValidation?: boolean = undefined;
    @observable isShowOrder: boolean = true;
    @observable codeAutoPack: string = moment().format('YYYYMMDD') + "0000";
    @observable id?: number;
    @observable step: PACKING_WAREHOUSE_STATUS = PACKING_WAREHOUSE_STATUS.STATUS_NEW;
    @observable type?: WAREHOUSE_PACKING_TYPE = undefined;
    @observable code?: string = '';
    @observable created_by?: IUser = new IUser();
    @observable packing_by?: IUser = new IUser();
    @observable status: PACKING_WAREHOUSE_STATUS = PACKING_WAREHOUSE_STATUS.STATUS_NEW;
    @observable created_at: string = moment().format("YYYY-MM-DD");
    @observable storekeeper?: IUser = new IUser();
    @observable isViewDetail: boolean = false;
    @observable isCreateOrUpdate: boolean = false;
    @observable selectPackage: any = undefined;
    @observable quality?: string = undefined;
    @observable quantity?: string = undefined;
    @observable order_selected: PackingOrderExtends[] = [];
    @observable data_package: PackingPackageModel[] = [];
    @observable warehouse?: IWarehouseAddress = undefined;
    @observable packing_at: string = moment().format("YYYY-MM-DD");
    @observable reference_type: PACKAGE_REFERENCE_TYPE[] = []
    @observable dataComboProduct: ComBoPackingSelected[] = []
    @observable dataNewProduct: NewProductPacking[] = []
    @observable documents?: InventoryImportDocumentModel[] = [];
    @observable edit_document?: InventoryImportDocumentModel = undefined;
    @observable documents_selected?: InventoryImportDocumentModel[] = [];
    @observable file_documents?: File[] = [];
    @observable due_date?: string = undefined;


    get dataProducts(): SaleOrderItemExtend[] {
        let data: SaleOrderItemExtend[] = [];
        for (let index = 0; index < this.order_selected!.length; index++) {
            const item = this.order_selected![index];
            if (item.sales_order_items)
                for (let index = 0; index < item.sales_order_items.length; index++) {
                    const element = item.sales_order_items[index];
                    let itemCheck = data.find(x => x.sku === element.sku);
                    if (itemCheck) {
                        // itemCheck.qty_ordered! += element.qty_ordered!;
                    } else {
                        data = [...data, element]
                    }
                }
        }
        return data;
    }

    get dataProductNew(): NewProductExtends[] {
        let data: NewProductExtends[] = [];
        for (let index = 0; index < this.dataNewProduct!.length; index++) {
            const item = this.dataNewProduct![index];
            if (item.products)
                for (let index = 0; index < item.products.length; index++) {
                    const element = item.products[index];
                    let itemCheck = data.find(x => x.sku === element.sku);
                    if (itemCheck) {
                        // itemCheck.qty_ordered! += element.qty_ordered!;
                    } else {
                        data = [...data, element]
                    }
                }
        }
        return data;
    }

    get dataProductCombo(): NewProductExtends[] {
        let data: NewProductExtends[] = [];
        for (let index = 0; index < this.dataComboProduct!.length; index++) {
            const item = this.dataComboProduct![index];
            if (item.products)
                for (let index = 0; index < item.products.length; index++) {
                    const element = item.products[index];
                    let itemCheck = data.find(x => x.sku === element.sku);
                    if (itemCheck) {
                        // itemCheck.qty_ordered! += element.qty_ordered!;
                    } else {
                        data = [...data, element]
                    }
                }
        }
        return data;
    }

    async getCodeAutoPack(order_id: string | number) {
        let { sessionStore } = useCoreStores();
        const res = await WarehouseAPI.createPackageBill({
            status: PackingStatus.STATUS_DRAFT,
            packing_lists_id: this.id,
            order_id: order_id,
            warehouse: {
                id: sessionStore.warehouse_working?.id,
                name: sessionStore.warehouse_working?.name,
            },
        })
        // this.codeAutoPack = (Number(this.codeAutoPack) + 1).toString();
        return res.Data.data
    }

    getProductInOrder(order_id: string | number, productId: string | number) {
        let order = this.order_selected.find(x => x.id === order_id);
        let product = order?.sales_order_items?.find(y => y.product_id === productId)
        return product;
    }

    constructor() {
        makeObservable(this);
    }
}