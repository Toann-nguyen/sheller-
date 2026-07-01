import { ArrayMinSize, ArrayNotEmpty, IsArray, IsInt, IsNotEmpty, IsString, Min, ValidateNested } from 'class-validator';
import { makeObservable, observable } from 'mobx';
import moment from 'moment';
import { CustomerModel, INVENTORY_EXPORT_STATUS, IUser, IWarehouseAddress, IngredientProductModel, InventoryExportDocumentModel, InventoryImportDocumentModel, PackageModel, PackingRequirementsWarehouseModel, REASON_PACKING_REQUIREMENTS_TYPE, REFERENCE_SUBTAB, REFERENCE_TYPE, SHIPPING_TYPE_EXPORT, ShippingPartnerModel, TRANSFER_TYPE, TransferModel, WAREHOUSE_PACKING_TYPE } from '../../../models';
import { IOrder, ISaleOrderItem } from './order.param';
import { ICountingUnit, IProduct } from './product.param';

export class CreateExportWarehouseInforObject {
  @ValidateNested()
  @IsNotEmpty({ message: 'error_warehouse_manager' })
  storekeeper?: IUser;

  @ValidateNested()
  @IsNotEmpty({ message: 'error_exporter' })
  export_by?: IUser;


  @ValidateNested()
  @IsNotEmpty({ message: 'error_warehouse_name' })
  warehouse?: IWarehouseAddress;

  @IsString()
  @IsNotEmpty({ message: 'error_export_date' })
  export_at?: any;

}

export class ReferencePurposeObject {
  @IsString()
  @IsNotEmpty({ message: 'error_export_purpose' })
  type?: EXPORT_TYPE
}

export class ValidateChoseReferencePacking {
  @IsArray()
  @ArrayNotEmpty({ message: 'error_reference_type' })
  @ArrayMinSize(1, { message: 'error_reference_type' })
  reference_type?: REFERENCE_TYPE[]
}

export class validateSelectShippingPartner {
  @ValidateNested()
  @IsNotEmpty({ message: 'eror_select_shipping_partner' })
  ship_by_vendor_info?: ShippingPartnerModel;

  // @IsInt()
  // @Min(1, { message: 'error_enter_shipping_fee' })
  // @IsNotEmpty({ message: 'error_expected_qty' })
  shipping_fee?: number;
}

export class validateSelectShippingByStaff {
  @ValidateNested()
  @IsNotEmpty({ message: 'eror_select_staff' })
  ship_by_user_info?: IUser;
}

export class ValidateFillQuantityExport {
  @IsInt()
  @Min(1, { message: 'error_qty_min' })
  @IsNotEmpty({ message: 'error_expected_qty' })
  qty_export?: number;
}
export class ValidateFillQualityExport {
  @IsNotEmpty({ message: "eror_quality_enter" })
  quality?: string
}

export class ValidateFillRealProductCheckingInformation {
  @IsInt()
  @Min(1, { message: 'error_qty_min' })
  @IsNotEmpty({ message: 'error_expected_qty' })
  real_qty_export?: number;

  @IsNotEmpty({ message: "eror_quality_enter" })
  quality_export?: string
}

export class ValidateFilInoformationOWithEachPurposeObject {
  @ValidateNested()
  @IsNotEmpty({ message: 'error_exporter' })
  receive_by?: IUser;

  @IsString()
  @IsNotEmpty({ message: 'error_export_date' })
  receive_due_date?: string

}
export class ValidateFillPackingRecieveInformation {
  @IsNotEmpty({ message: 'error_packer' })
  packing_by?: IUser;

  @IsString()
  @IsNotEmpty({ message: 'error_packing_due_date' })
  packing_due_date?: string

}

export enum EXPORT_TYPE {
  TRANSITION = "transition",
  CUSTOMER = "customer",
  PACKING = "packing",
  FIX_OTHER = "fix_other",
  OTHER = "other",
}

export enum EXPORT_TYPE_OPTION {
  CUSTOMER = "customer",
  SHIPPING = "shipping",
}
export class CustomerExportModel {
  id?: number
  address?: string
  avatar?: string
  call_accounts?: any
  dob?: string
  email?: string
  fullname?: string
  gender?: string
  language?: string
  note?: string
  phone_number?: string
  role_info?: any
  username?: string
  img?: string
}


export class CoutingDeiverCostModel {
  @observable diliveryCost?: number = undefined;
  @observable VAT?: number = undefined;
  @observable total?: number = undefined;

  constructor() {
    makeObservable(this);
  }
}

export class IQuantityExportCompound {
  @observable quantity?: number = 1;
  @observable unit?: ICountingUnit = undefined;
  @observable price?: number = 0;
  @observable isValidated: boolean = false;
  constructor() {
    makeObservable(this);
  }
}

export class ProductExportExtends extends IProduct {
  id_update?: number = undefined;
  product_id?: number = undefined;
  @observable real_qty_export?: IQuantityExportCompound[] = [new IQuantityExportCompound()];
  @observable qty_export?: IQuantityExportCompound[] = [new IQuantityExportCompound()];
  @observable quality_export?: string = "";
  counting_unit_id?: number = undefined;
  order_info?: IOrder = undefined;
  order_id?: number = undefined;
  transfer_list_id?: number = undefined;
  request_packing_id?: number = undefined;
  packing_list_id?: number = undefined;
  @observable unit?: ICountingUnit = undefined;
  @observable note?: string = undefined;
  @observable selected?: boolean = undefined;
  @observable counting_unit?: {
    id?: number;
    name?: string;
  } = undefined;
  @observable isValidated?: boolean = false;
  @observable erorrQuality?: string = undefined;
  @observable errorMinLength?: string = undefined;
  @observable errorNotMatchQuantity?: string = undefined;
  @observable erorrQuantity?: boolean = undefined;
  @observable ingredient_products?: IngredientProductModel[] = undefined;
  @observable quantityChildUnit?: {
    qty?: number,
    counting_unit_id?: number,
    counting_unit_name?: string,
  } = undefined

  constructor() {
    super()
    makeObservable(this);
  }
}


export class PackageExport extends PackageModel {
  package_code?: string
  real_fee?: string
  export_lists_id?: number
  package_id?: number = undefined;
  id_update?: number = undefined;
  order_info?: IOrder = undefined;
  transfer_list_id?: number = undefined;
  package_info?: PackageModel = undefined;
  @observable selected?: boolean = undefined;
  @observable quality?: string = "";
  @observable erorrQuality?: string = undefined;
  @observable isValidated?: boolean = false;
  constructor() {
    super()
    makeObservable(this);
  }
}

export class ExportOrderExtends extends IOrder {
  @observable sales_order_items: ExtenSaleOrderItem[] | undefined = undefined
  @observable packages?: PackageExport[] = [];
  get totalExpectSaleItemPrice() {
    return this?.sales_order_items?.map(x => x.totalExpectProductPayment).reduce((partialSum, a) => partialSum + a, 0) || 0;
  }
  get totaReallSaleItemPrice() {
    return this?.sales_order_items?.map(x => x.totalRealProductPayment).reduce((partialSum, a) => partialSum + a, 0) || 0;
  }
  get expectMoneyAfterDeduction() {
    return Number(this.totalExpectSaleItemPrice) - Number(this.discount_amount)
  }
  get realMoneyAfterDeduction() {
    return Number(this.totaReallSaleItemPrice) - Number(this.discount_amount)
  }
  constructor() {
    super()
    makeObservable(this)
  }
}

export class ExtenSaleOrderItem extends ISaleOrderItem {
  @observable real_qty_export?: IQuantityExportCompound[] = [new IQuantityExportCompound()];
  @observable quality_export?: string = "";
  @observable selected?: boolean = false;
  @observable id_update?: number = undefined;
  @observable isValidated?: boolean = false;
  @observable quantityChildUnit?: {
    qty?: number,
    counting_unit_id?: number,
    counting_unit_name?: string,
  } = undefined
  @observable erorrQuantity?: string = undefined;
  @observable erorrQuality?: string = undefined;
  @observable errorNotMatchQuantity?: string = undefined;
  @observable errorMinLength?: string = undefined;
  get totalExpectAmount() {
    return this?.quantity?.map(x => Number(x.real_price) * Number(x.qty_ordered)).reduce((partialSum, a) => partialSum + a, 0);
  }
  get totalRealAmount() {
    return this?.real_qty_export?.map(x => Number(x.price) * Number(x.quantity)).reduce((partialSum, a) => partialSum + a, 0);
  }
  get totalExpectTax() {
    if (this.taxes && this?.taxes?.length > 0) {
      return this?.taxes?.map(x => Number(x?.rate) * Number(this.totalExpectAmount) / 100).reduce((partialSum, a) => partialSum + a, 0);
    }
    return 0;
  }
  get totalRealTax() {
    if (this.taxes && this?.taxes?.length > 0) {
      return this?.taxes?.map(x => Number(x?.rate) * Number(this.totalRealAmount) / 100).reduce((partialSum, a) => partialSum + a, 0);
    }
    return 0;
  }

  get totalExpectProductPayment() {
    return Number(this.totalExpectAmount || 0) + Number(this.totalExpectTax || 0) - Number(this.discount || 0)
  }
  get totalRealProductPayment() {
    return Number(this.totalRealAmount || 0) + Number(this.totalRealTax || 0) - Number(this.discount || 0)
  }
  constructor() {
    super()
    makeObservable(this)
  }
}

export class WarehouseTransferModelExtend extends TransferModel {
  @observable items?: (ProductExportExtends & PackageExport)[] = []
  constructor() {
    super();
    makeObservable(this);
  }
}

export class WarehouseResquestPackingExtend extends PackingRequirementsWarehouseModel {
  @observable products?: ProductExportExtends[] = [];
  constructor() {
    super();
    makeObservable(this);
  }
}
export class WarehouseExportPackingExtend {
  id?: number = undefined;
  code?: string = undefined;
  reason_type?: string = undefined;
  created_at?: string = undefined
  created_by?: IUser = undefined
  order_ids?: number[] = [];
  @observable products?: ProductExportExtends[] = [];
  constructor() {
    makeObservable(this);
  }
}

export class CreateExportWarehouseModel {
  //view
  @observable isShowOrder = true;
  //

  @observable id?: number;
  @observable isCheckValidate = false;
  @observable step: number = 1;
  @observable code: string = '';
  @observable created_by?: IUser = new IUser();
  @observable created_at: moment.Moment = moment();
  @observable storekeeper?: IUser = new IUser();
  @observable warehouse: IWarehouseAddress = {};
  @observable export_by?: IUser = new IUser();
  @observable export_at?: string;
  @observable customer?: CustomerModel = undefined;
  @observable customer_switch_type?: "lead" | "customer" = undefined
  @observable orders: IOrder[] = [];
  @observable orders_selected: ExportOrderExtends[] = [];
  @observable attachments?: InventoryExportDocumentModel[] = [];
  @observable type?: EXPORT_TYPE = undefined;
  @observable option_type?: EXPORT_TYPE_OPTION = undefined;
  @observable products: ProductExportExtends[] = [];
  @observable warehouse_import?: IWarehouseAddress = undefined;
  @observable user_import?: IUser = undefined;
  @observable packages: PackageExport[] = []
  @observable shipping_type?: SHIPPING_TYPE_EXPORT = SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR;
  @observable ship_by_vendor_id?: number = undefined;
  @observable ship_by_vendor_info?: ShippingPartnerModel = undefined;
  @observable ship_by_user_info?: IUser = undefined;
  @observable ship_by_user_id?: number = undefined;
  @observable packing_by_id?: number = undefined;
  @observable packing_by?: IUser = undefined;
  @observable receive_by?: IUser = undefined;
  @observable receive_due_date?: string = undefined
  @observable packing_due_date?: string = undefined
  @observable reference_type: REFERENCE_TYPE[] = [];
  @observable reference_subtab?: REFERENCE_SUBTAB = undefined
  @observable shipping_fee?: number = 0;
  @observable notes?: string = undefined;
  @observable data_transfer: WarehouseTransferModelExtend[] = [];
  @observable data_request_packing: WarehouseResquestPackingExtend[] = [];
  @observable data_packing_bill: WarehouseExportPackingExtend[] = [];
  @observable onlyWithTransfer?: boolean = false;
  @observable transfer_type?: TRANSFER_TYPE = undefined
  @observable packing_type?: WAREHOUSE_PACKING_TYPE = undefined
  @observable request_packings_type?: REASON_PACKING_REQUIREMENTS_TYPE = undefined
  @observable file_documents?: File[] = [];
  @observable edit_document?: InventoryImportDocumentModel = undefined;
  @observable documents_selected?: InventoryImportDocumentModel[] = [];
  @observable documents?: InventoryImportDocumentModel[] = [];
  @observable confirm_documents?: boolean = false;
  @observable isConfirmFinish?: boolean = false;

  @observable quantityInWarehouse: any[] = [];

  constructor() {
    makeObservable(this);
  }
  get totalOrderDiscount() {
    return this.orders_selected.map(x => x.discount_amount!).reduce((partialSum, a) => partialSum + a, 0);
  }

  get totalProductDiscount() {
    return this.dataToPrintSaleItem.map(x => x.discount!).reduce((partialSum, a) => partialSum + a, 0) || 0;
  }

  get totalProductTax() {
    if (this.step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
      return this.dataToPrintSaleItem.map(x => x.totalExpectTax!).reduce((partialSum, a) => partialSum + a, 0);
    }
    if (this.step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED || this.step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
      return this.dataToPrintSaleItem.map(x => x.totalRealTax!).reduce((partialSum, a) => partialSum + a, 0);
    }
    return 0
  }

  get totalProductMoney() {
    if (this.step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
      return this.dataToPrintSaleItem.map(x => x.totalExpectAmount!).reduce((partialSum, a) => partialSum + a, 0);
    }
    if (this.step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED || INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
      return this.dataToPrintSaleItem.map(x => x.totalRealAmount!).reduce((partialSum, a) => partialSum + a, 0);
    }
    return 0
  }


  get TotalPayment() {
    if (this.step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
      return this.orders_selected.map(x => x.expectMoneyAfterDeduction!).reduce((partialSum, a) => partialSum + a, 0);
    }
    if (this.step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED || INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
      return this.orders_selected.map(x => x.realMoneyAfterDeduction!).reduce((partialSum, a) => partialSum + a, 0);
    }
    return 0
  }

  get totalPackagePrice() {
    return this.packages.map(x => Number(x.grand_total)).reduce((partialSum, a) => partialSum + a, 0)
  }

  get dataToPrintSaleItem(): ExtenSaleOrderItem[] {
    let productsTemp: ExtenSaleOrderItem[] = [];
    for (let i = 0; i < this.orders_selected.length; i++) {
      let newSaleArrays = this.orders_selected[i].sales_order_items?.map(saleitem => {
        return Object.assign(new ExtenSaleOrderItem(), saleitem)
      })
      productsTemp = [...productsTemp, ...newSaleArrays || []]
    }
    return productsTemp
  }
  get dataToPrintProductInRequestPackingBill(): ProductExportExtends[] {
    let productsTemp: ProductExportExtends[] = [];
    for (let i = 0; i < this.data_request_packing.length; i++) {
      let newSaleArrays = this.data_request_packing[i].products?.map(product => {
        return Object.assign(new ProductExportExtends(), product)
      })
      productsTemp = [...productsTemp, ...newSaleArrays || []]
    }
    return productsTemp
  }
  get dataToPrintProductInPackingBill(): ProductExportExtends[] {
    let productsTemp: ProductExportExtends[] = [];
    for (let i = 0; i < this.data_packing_bill.length; i++) {
      let newSaleArrays = this.data_packing_bill[i].products?.map(product => {
        return Object.assign(new ProductExportExtends(), product)
      })
      productsTemp = [...productsTemp, ...newSaleArrays || []]
    }
    return productsTemp
  }
  get dataToPrintProductInExportTransfer(): ProductExportExtends[] {
    let productsTemp: ProductExportExtends[] = [];
    for (let i = 0; i < this.data_transfer.length; i++) {
      let newSaleArrays = this.data_transfer[i].items?.map(itemTransfer => {
        return Object.assign(new ExtenSaleOrderItem(), itemTransfer)
      })
      productsTemp = [...productsTemp, ...newSaleArrays || []]
    }
    return productsTemp
  }
  get dataToPrintPackageInExportTransfer(): PackageExport[] {
    let packagesTemp: PackageExport[] = [];
    for (let i = 0; i < this.data_transfer.length; i++) {
      let packageArrays = this.data_transfer[i].items?.map(pack => {
        return Object.assign(new PackageExport(), pack)
      })
      packagesTemp = [...packagesTemp, ...packageArrays || []]
    }
    return packagesTemp
  }

  get dataProducts(): ExtenSaleOrderItem[] {
    let productsTemp: ExtenSaleOrderItem[] = [];
    for (let i = 0; i < this.orders_selected.length; i++) {
      productsTemp = [...productsTemp, ...this.orders_selected[i].sales_order_items!]
    }
    let deepCopyProduct = JSON.parse(JSON.stringify(productsTemp));
    let products = this.removeDuplicateSaleItem(deepCopyProduct);
    products.map((item) => {
      let counting_units = item.counting_units!;
      if (item.real_qty_export && item.real_qty_export.length) {
        let total: number = 0;
        item.real_qty_export.forEach((qty) => {
          let unitRate = counting_units!.find(x => x.id == qty.unit?.id);
          total += unitRate!.ratio! * qty.quantity!;
        })
        item.quantityChildUnit = {
          counting_unit_id: counting_units[counting_units.length - 1].id,
          counting_unit_name: counting_units[counting_units.length - 1].name,
          qty: total,
        }
      }
      return item;
    })
    return products;
  }

  get productsWithQuantity(): ProductExportExtends[] {
    let products = JSON.parse(JSON.stringify(this.products))
    products = products.map((item) => {
      let counting_units = item.counting_units!;
      if (item.real_qty_export && item.real_qty_export.length) {
        let total: number = 0;
        item.real_qty_export.forEach((qty) => {
          let unitRate = counting_units!.find(x => x.id == qty.unit?.id);
          total += unitRate!.ratio! * qty.quantity!;
        })
        item.quantityChildUnit = {
          counting_unit_id: counting_units[counting_units.length - 1].id,
          counting_unit_name: counting_units[counting_units.length - 1].name,
          qty: total,
        }
      }
      return item;
    })
    return products;
  }

  get dataProductsFromTransition(): ProductExportExtends[] {
    let productsTemp: ProductExportExtends[] = [];
    for (let i = 0; i < this.data_transfer.length; i++) {
      productsTemp = [...productsTemp, ...this.data_transfer[i].items!]
    }
    let deepCopyProduct = JSON.parse(JSON.stringify(productsTemp));
    let products = this.removeDuplicateItem(deepCopyProduct);
    products.map((item) => {
      let counting_units = item.counting_units!;
      if (item.real_qty_export && item.real_qty_export.length) {
        let total: number = 0;
        item.real_qty_export.forEach((qty) => {
          let unitRate = counting_units!.find(x => x.id == qty.unit?.id);
          total += unitRate!.ratio! * qty.quantity!;
        })
        item.quantityChildUnit = {
          counting_unit_id: counting_units[counting_units.length - 1].id,
          counting_unit_name: counting_units[counting_units.length - 1].name,
          qty: total,
        }
      }
      return item;
    })
    return products;
  }

  get dataOrderFromExportForShippingPartner(): ExportOrderExtends[] {
    let data: ExportOrderExtends[] = [];
    this.packages.forEach((item) => {
      let itemExist = data.find(x => x.id === item.id);
      if (!itemExist) {
        let newOrder = Object.assign(new ExportOrderExtends(), item.order_info);
        newOrder.shipping_address = item.shipping_address
        newOrder.packages?.push(item)
        data.push(newOrder)
      } else {
        data = data.map(el => {
          if (el.code == item.code)
            el.packages = [...el.packages || [], item]
          return el
        })
      }
    })
    return data;
  }

  get dataPackageFromTransition(): PackageExport[] {
    let data: PackageExport[] = [];
    this.data_transfer?.forEach((transferBill) => {
      data = [...data, ...transferBill.items!]
    })
    return data
  }
  get dataProductRefByRequesPacking(): ProductExportExtends[] {
    let productsTemp: ProductExportExtends[] = [];
    for (let i = 0; i < this.data_request_packing.length; i++) {
      productsTemp = [...productsTemp, ...this.data_request_packing[i].products!]
    }
    let deepCopyProduct = JSON.parse(JSON.stringify(productsTemp));
    let products = this.removeDuplicateItem(deepCopyProduct);
    products.map((item) => {
      let counting_units = item.counting_units!;
      if (item.real_qty_export && item.real_qty_export.length) {
        let total: number = 0;
        item.real_qty_export.forEach((qty) => {
          let unitRate = counting_units!.find(x => x.id == qty.unit?.id);
          total += unitRate!.ratio! * qty.quantity!;
        })
        item.quantityChildUnit = {
          counting_unit_id: counting_units[counting_units.length - 1].id,
          counting_unit_name: counting_units[counting_units.length - 1].name,
          qty: total,
        }
      }
      return item;
    })
    return products;
  }

  get listIngredientProducts(): IngredientProductModel[] {
    let productsTemp: ProductExportExtends[] = [];
    let ingredientProducts: IngredientProductModel[] = [];
    for (let i = 0; i < this.data_packing_bill.length; i++) {
      productsTemp = [...productsTemp, ...this.data_packing_bill[i].products!]
    }
    for (let i = 0; i < productsTemp.length; i++) {
      ingredientProducts = [...ingredientProducts, ...productsTemp[i].ingredient_products!]
    }
    let deepCopyProduct = JSON.parse(JSON.stringify(ingredientProducts));
    let products = this.removeDuplicateIngredientItem(deepCopyProduct);
    return products;
  }

  get dataProductRefByPackingBill(): ProductExportExtends[] {
    let productsTemp: ProductExportExtends[] = [];
    for (let i = 0; i < this.data_packing_bill.length; i++) {
      productsTemp = [...productsTemp, ...this.data_packing_bill[i].products!]
    }
    let deepCopyProduct = JSON.parse(JSON.stringify(productsTemp));
    let products = this.removeDuplicateItem(deepCopyProduct);
    products.map((item) => {
      let counting_units = item.counting_units!;
      if (item.real_qty_export && item.real_qty_export.length) {
        let total: number = 0;
        item.real_qty_export.forEach((qty) => {
          let unitRate = counting_units!.find(x => x.id == qty.unit?.id);
          total += unitRate!.ratio! * qty.quantity!;
        })
        item.quantityChildUnit = {
          counting_unit_id: counting_units[counting_units.length - 1].id,
          counting_unit_name: counting_units[counting_units.length - 1].name,
          qty: total,
        }
      }
      return item;
    })
    return products;
  }

  removeDuplicateIngredientItem(deepCopyProduct: IngredientProductModel[]): IngredientProductModel[] {
    let productRemoveDuplication: IngredientProductModel[] = [];
    for (let product of deepCopyProduct) {
      let productExist = productRemoveDuplication.find(x => x.product_sku === product.product_sku);
      if (productExist) {
        product.quantity?.forEach(el => {
          let itemExist = productExist?.quantity?.find(x => x.counting_unit_id === el.counting_unit_id);
          if (itemExist) {
            itemExist!.qty = Number(itemExist?.qty) + Number(el.qty)
          } else {
            productExist!.quantity = [...productExist?.quantity || [], el]
          }
        })
      } else {
        productRemoveDuplication = [...productRemoveDuplication, product]
      }
    }
    this.convertToSmallUnit(productRemoveDuplication)
    return productRemoveDuplication;
  }

  convertToSmallUnit(products: IngredientProductModel[]) {
    products.map((item) => {
      let counting_units = item.counting_units!;
      if (item.quantity && item.quantity.length) {
        let total: number = 0;
        item.quantity.forEach((qty) => {
          let unitRate = counting_units!.find(x => x.id == qty.counting_unit_id);
          total += unitRate!.ratio! * qty.qty!;
        })
        item.quantityChildUnit = {
          counting_unit_id: counting_units[counting_units.length - 1].id,
          counting_unit_name: counting_units[counting_units.length - 1].name,
          qty: total,
        }
      }
      return item;
    })
  }

  removeDuplicateItem(deepCopyProduct: ProductExportExtends[]): ProductExportExtends[] {
    let productRemoveDuplication: ProductExportExtends[] = [];
    for (let product of deepCopyProduct) {
      let productExist = productRemoveDuplication.find(x => x.sku === product.sku);
      if (productExist) {
        product.qty_export?.forEach(el => {
          let itemExist = productExist?.qty_export?.find(x => x.unit?.id === el.unit?.id);
          if (itemExist) {
            itemExist!.quantity = Number(itemExist?.quantity) + Number(el.quantity)
          } else {
            productExist!.qty_export = [...productExist?.qty_export || [], el]
          }
        })
        product.real_qty_export?.forEach(el => {
          let itemExist = productExist?.real_qty_export?.find(x => x.unit?.id === el.unit?.id);
          if (itemExist) {
            itemExist!.quantity = Number(itemExist?.quantity) + Number(el.quantity)
          } else {
            productExist!.real_qty_export = [...productExist?.real_qty_export || [], el]
          }
        })
      } else {
        productRemoveDuplication = [...productRemoveDuplication, product]
      }
    }
    return productRemoveDuplication;
  }
  removeDuplicateSaleItem(deepCopyProduct: any[]) {
    let productRemoveDuplication: ExtenSaleOrderItem[] = [];
    for (let product of deepCopyProduct) {
      let productExist = productRemoveDuplication.find(x => x.sku === product.sku);
      if (productExist) {
        product.quantity?.forEach(el => {
          let itemExist = productExist?.quantity?.find(x => x.counting_unit_id === el.counting_unit_id);
          if (itemExist) {
            itemExist!.qty_ordered = Number(itemExist?.qty_ordered) + Number(el.qty_ordered)
          } else {
            productExist!.quantity = [...productExist?.quantity || [], el]
          }
        })
        product.real_qty_export?.forEach(el => {
          let itemExist = productExist?.real_qty_export?.find(x => x.unit?.id === el.unit?.id);
          if (itemExist) {
            itemExist!.quantity = Number(itemExist?.quantity) + Number(el.quantity)
          } else {
            productExist!.real_qty_export = [...productExist?.real_qty_export || [], el]
          }
        })
      } else {
        productRemoveDuplication = [...productRemoveDuplication, product]
      }
    }
    return productRemoveDuplication;
  }
}

export class PrintExportWarehouseSetting {
  @observable is_created_at?: boolean = true;
  @observable is_created_by?: boolean = true;
  @observable is_exporter?: boolean = true;
  @observable is_export_date?: boolean = true;
  @observable is_total_payment?: boolean = true;
  @observable is_phone_number?: boolean = true;
  @observable is_address?: boolean = true;
  @observable is_orders?: boolean = true;
  @observable is_storekeeper?: boolean = true;
  @observable is_accountant?: boolean = true;
  @observable is_profresinal?: boolean = true;
  @observable is_display_footer?: boolean = true;
  @observable is_tax?: boolean = true;
  @observable is_vendor_from?: boolean = true;
  @observable is_vendor_email?: boolean = true;
  @observable is_receiver?: boolean = true;
  @observable is_receive_in_advance?: boolean = true;
  @observable is_bill_note?: boolean = true;
  @observable is_product_note?: boolean = true;
  @observable is_reference?: boolean = true;
  @observable is_shipping_fee?: boolean = true;

  constructor() {
    makeObservable(this)
  }
}
