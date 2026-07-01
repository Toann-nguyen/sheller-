import { ArrayMinSize, ArrayNotEmpty, IsArray, IsInt, IsNotEmpty, IsNumber, IsString, Matches, MaxLength, Min, MinLength, ValidateNested } from "class-validator";
import { makeObservable, observable } from "mobx";
import { IngredientProductModel } from "../../../models/ingredient-product-model";
import { ICountingUnitProduct } from "./cart.param";
export class ICountingUnit {
  id?: number;
  name?: string;
  created_at?: string;
  is_active?: number;
  is_default?: boolean;
  description?: string;
  qty?: number;
  long?: string;
  weight?: string;
  width?: string;
  height?: string;
  ratio?: number;
  box_type_id?: number;
}
export enum BOOLEAN_ENUM {
  ENUM_TRUE = 1,
  ENUM_FALSE = 0
}

export enum PRODUCT_TYPE {
  COMBO = "group",
}

export interface IProductResponse {
  data: IProduct[];
}

export interface IProductInventory {
  created_at?: string;
  id?: number;
  product_id?: number;
  warehouse_id?: number;
  qty?: number;
  warehouse?: any;
  qty_text?: string;
  saleable_text?: string;
}

export interface IProductService {
  id?: number | string;
  name?: string;
  sku?: string;
  logo?: string;
  price?: number
}

export interface IProductInitInventory {
  [key: number]: number;
}

export interface IIProductQty {
  warehouse_id: string;
  qty_detail: IProductQuantityDetail;
}

export interface IProductQuantityDetail {
  available: IQuantityProduct[];
  saleable: IQuantityProduct[];
  waiting_export: IQuantityProduct[];
  up_coming: IQuantityProduct[];
}

export interface IQuantityProduct {
  qty?: number;
  counting_unit_id?: number;
  counting_unit_name?: string;
  price?: number;
}

export interface IProductCustomerGroup {
  [customer_group_id: number]: string;
}

export interface IProductCustomField {
  id: number;
  name?: string;
  value?: string;
}

export class IProduct {
  id?: number;
  name?: string;
  sku?: string;
  logo?: string;
  cover?: string;
  price?: number;
  discount_percent?: number;
  description?: string;
  currency?: string;
  vendors?: any;
  factory?: any;
  category_name?: string;
  images?: IProductImage[];
  priceimports?: IProductPriceImport;
  pricesales?: IProductPriceImport;
  ingredient_products?: IngredientProductModel[]
  qty?: IIProductQty[];
  saleable_qty?: IIProductQty;
  inventory_qty?: IProductInventory[];
  children?: IProduct[];
  created_at?: string;
  has_price?: number;
  price_settings?: IProductPriceSetting[];
  tier_price_settings?: any;
  parent_product_id?: number;
  is_inventory_initialized?: boolean;
  barcode?: string;
  imei?: string;
  is_active?: BOOLEAN_ENUM;
  number_inventory?: IProductInitInventory;// data create
  counting_units?: ICountingUnit[];
  is_service?: BOOLEAN_ENUM;
  qty_text?: string;
  saleable_text?: string;
  customer_groups?: IProductCustomerGroup;
  configurable_attributes?: IConfigurableAttributes[];
  ingredi
  options?: number[];
  partner_detail_url?: string;
  custom_fields?: IProductCustomField[];
  taxes?: ITax[]
  categories?: {
    name: string;
    id: number;
  }[];
  image_ids?: number[];
  video_ids?: number[];
  attribute_set?: { name: string; id: string; };
  attributes?: ItemAttribute[];
  characteristics?: number[];
  recent_import_price?: string;
  quantity?: number;

  rfid_tag?: {
    tag_id: string,
    status: number,
    counting_unit_id: number,
    counting_unit_name: string,
    lastest_update_at: string,
  }
}

export class IConfigurableAttributes {
  name?: string;
  values?: string[];
}

export class ITax {
  id?: number;
  name?: string;
  rate?: number;
  value?: number;
}

export interface IProductImage {
  id?: number;
  url?: string;
}

export interface IProductPriceImport {
  min?: number;
  avg?: number;
  max?: number;
}

export interface IProductPriceSetting {
  customer_group_id?: number;
  price?: number;
  counting_unit_id?: number;
  counting_unit_name?: string;
  product_sku?: string;
  product_options?: number[];
  barcode?: string;
}

export class IProductPriceConfig {
  @observable image_ids: number[] = [];
  @observable customer_group_id?: number = undefined;
  @observable discount: number = 0;
  @observable taxes?: ITax[] = [];
  @observable configurable_attribute?: number[] = [];
  @observable sku?: string = undefined;
  @observable barcode?: string = undefined;
  @observable child_id?: number = undefined;
  @observable quantity?: ICountingUnitProduct[] = [];
  @observable product_id?: number = undefined;
  constructor() {
    makeObservable(this)
  }
}

export class CreateProductBasicInforObject {
  @IsString()
  @IsNotEmpty({ message: "error_product_name" })
  @MinLength(10, { message: "error_product_name_min_max_length" })
  @MaxLength(120, { message: "error_product_name_min_max_length" })
  name?: string;

  @IsArray()
  @IsNumber({}, { each: true, message: 'error_product_category' })
  @ArrayNotEmpty({ message: 'error_product_category' })
  category?: number[];

  @IsString()
  @IsNotEmpty({ message: "error_product_sku" })
  @MinLength(6, { message: "error_product_sku_min_length" })
  @MaxLength(15, { message: "error_product_sku_max_length" })
  @Matches(/^[a-zA-Z0-9_]+$/, { message: 'error_sku_not_correct' })
  sku?: string;

  // @IsString()
  // @IsNotEmpty({ message: "error_product_sku" })
  barcode?: string;

  // @IsString()
  imei?: string;

  @IsString()
  @IsNotEmpty({ message: "error_product_desc" })
  description?: string;
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayNotEmpty({ message: 'error_images_min_length' })
  @ArrayMinSize(1, { message: 'error_images_min_length' })
  images?: ImagesProductModel[];
}

export class CreateProductAttributeObject {
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayNotEmpty({ message: 'error_product_attribute' })
  @ArrayMinSize(0, { message: 'error_product_attribute' })
  attributes?: ItemAttributeCreateProduct[];
}

export class CreateProductItemAttributeObject {
  @IsString()
  @IsNotEmpty({ message: 'error_product_attribute_label' })
  label?: string;

  @IsString()
  @IsNotEmpty({ message: 'error_product_attribute_value' })
  value?: string;
}

export class CreateProductInforShippingObject {
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayNotEmpty({ message: 'error_product_unit' })
  @ArrayMinSize(0, { message: 'error_product_unit' })
  units?: UnitsCreateProduct[];

  @IsArray()
  @IsNumber({}, { each: true, message: 'error_product_characteristics' })
  @ArrayNotEmpty({ message: 'error_product_characteristics' })
  characteristics?: number[];
}

export class CreateProductItemUnitsObject {
  @IsInt()
  @Min(0, { message: 'error_product_unit_qty' })
  @IsNotEmpty({ message: 'error_product_unit_qty' })
  qty?: number;
}

export class CreateAttributeTemplateObject {
  @IsString()
  @IsNotEmpty({ message: 'error_name' })
  label?: string;

  @IsString()
  @IsNotEmpty({ message: 'error_type' })
  type?: string;
}

export class CreateNewUnitObject {
  @IsString()
  @IsNotEmpty({ message: 'error_name' })
  name?: string;

  @IsInt()
  @IsNotEmpty({ message: 'error_status' })
  is_active?: number;
}

export class CreateBoxTemplateUnitObject {
  @IsString()
  @IsNotEmpty({ message: 'error_name' })
  name?: string;

  @IsString()
  @IsNotEmpty({ message: 'error_name' })
  long?: number;

  @IsString()
  @IsNotEmpty({ message: 'error_name' })
  width?: number;

  @IsString()
  @IsNotEmpty({ message: 'error_name' })
  height?: number;

  // @IsString()
  // @IsNotEmpty({ message: 'error_type' })
  // type?: string;
}

export class ImagesProductModel {
  // @observable image?: File = undefined;
  @observable image_link?: string = undefined;
  @observable id?: number = undefined;
  @observable id_mapping?: string = undefined;
  constructor() {
    makeObservable(this)
  }
}

export class VideoProductModel {
  // @observable video?: File = undefined;
  @observable video_link?: string = undefined;
  @observable id?: number = undefined;
  @observable id_mapping?: string = undefined;
  constructor() {
    makeObservable(this)
  }
}

export class OptionAttribute {
  @observable id?: number;
  @observable name?: string;
  @observable sort_order?: number;
}
export class ItemAttribute {
  @observable id?: number;
  @observable name?: string = undefined;
  @observable value?: any = undefined;
  @observable type?: ATTRIBUTE_TYPE = undefined;
  @observable is_visible_on_default?: number = 0;
  @observable options: OptionAttribute[] = []
  @observable error_value?: string = undefined;
  @observable isValidated: boolean = false;

  constructor() {
    makeObservable(this)
  }
}


export class ItemAttributeCreateProduct {
  @observable label?: string = undefined;
  @observable value?: any = undefined;
  @observable type?: string = undefined;
  @observable flag_id?: number = undefined;
  @observable list_selected?: ItemAttributeTemplate[] = [];
  @observable is_visible_on_default?: number = 0;
  @observable error_value?: string = undefined;
  @observable isValidated: boolean = false;

  constructor() {
    makeObservable(this)
  }
}

export class CreateAttributeTemplate {
  @observable label?: string = undefined;
  @observable type?: string = undefined;
  @observable select_template?: ItemAttributeTemplate[] = [];
  @observable error_option?: string = undefined;

  constructor() {
    makeObservable(this)
  }
}

export class ItemAttributeTemplate {
  @observable id?: number = undefined;
  @observable value?: string = undefined;
  @observable error_value?: string = undefined;
  @observable isValidated?: boolean = false;

  constructor() {
    makeObservable(this)
  }
}

export class IProductClassify {
  @observable name?: string = undefined;
  @observable classifies?: ItemProductClassify[] = [new ItemProductClassify()];
  @observable error_name?: string = undefined;

  constructor() {
    makeObservable(this)
  }
}

export class ItemProductClassify {
  @observable id?: number = undefined;
  @observable value?: string = undefined;
  @observable error_value?: string = undefined;
  @observable isValidated: boolean = false;

  constructor() {
    makeObservable(this)
  }
}

export class ItemPriceUnit {
  @observable unit?: ICountingUnit = new ICountingUnit;
  @observable price?: number = 0;

  constructor() {
    makeObservable(this)
  }
}

export class UnitsCreateProduct {
  @observable id?: number = undefined;
  @observable counting_unit?: ICountingUnit = undefined;
  @observable qty?: number = 0;
  @observable weight?: string = undefined;
  @observable long?: string = undefined;
  @observable width?: string = undefined;
  @observable height?: string = undefined;
  @observable box_type_id?: number = undefined;
  @observable is_default?: boolean = false;
  @observable price?: number = 0;
  @observable quick_price?: number = 0;
  @observable isValidated: boolean = false;
  @observable error_qty?: string = undefined;
  @observable error_price?: string = undefined;

  constructor() {
    makeObservable(this)
  }
}

export class CreateNewUnitProduct {
  @observable name?: string = undefined;
  @observable is_active?: number = undefined;
  @observable description?: string = undefined;
  @observable is_default?: boolean = false;
  @observable is_service?: number = 0;

  constructor() {
    makeObservable(this)
  }
}

export class CreateBoxTemplateUnit {
  @observable name?: string = undefined;
  @observable type?: string = undefined;
  @observable long?: number = 0;
  @observable width?: number = 0;
  @observable height?: number = 0;
  @observable specifications?: any = undefined;
  @observable material?: any = undefined;
  @observable isValidated?: boolean = false;

  constructor() {
    makeObservable(this)
  }
}

export class ImportProductModel {
  @observable file?: File = undefined;
  @observable id_temp?: string = undefined;
  @observable name?: string = undefined;
  @observable sku?: string = undefined;
  @observable barcode?: string = undefined;
  @observable unit?: string = undefined;
  @observable price?: number = 0;
  @observable imei?: string = undefined;
  @observable description?: string = undefined;
  @observable typeImport?: "SP thường" | "SP dịch vụ" = undefined;
  @observable is_service?: number = 0 // 0 không là dịch vụ, 1 là dịch vụ

  constructor() {
    makeObservable(this);
  }
}

export class CreateProductModel {
  @observable detailProductUpdate?: IProduct = undefined;
  @observable id?: number = undefined;
  // @observable cover?: File = undefined;
  // @observable cover_link?: string = undefined;
  @observable images?: ImagesProductModel[] = [];
  @observable video?: VideoProductModel = undefined;
  @observable image_ids: number[] = [];
  @observable video_ids: number[] = [];
  @observable name?: string = undefined;
  @observable category?: number[] = [];
  @observable category_data?: any[] = [];
  @observable is_service?: number = 0;
  @observable sku?: string = undefined;
  @observable barcode?: string = undefined;
  @observable imei?: string = undefined;
  @observable description?: string = undefined;
  @observable name_template?: string = undefined;
  @observable attributes_create?: ItemAttributeCreateProduct[] = [];
  @observable is_attribute_template: boolean = false;
  @observable attribute_set?: { name: string; id: string; } = undefined
  @observable attributes: ItemAttribute[] = [];
  @observable classify?: IProductClassify[] = [];
  @observable units?: UnitsCreateProduct[] = [];
  @observable characteristics?: number[] = [];
  @observable create_attribute: CreateAttributeTemplate = new CreateAttributeTemplate();
  @observable attributes_template?: ItemAttributeCreateProduct[] = [];
  @observable create_unit: CreateNewUnitProduct = new CreateNewUnitProduct();
  @observable create_box_template: CreateBoxTemplateUnit = new CreateBoxTemplateUnit();
  @observable taxes: ITax[] = []
  @observable created_at?: string;

  //combo
  @observable type?: PRODUCT_TYPE = undefined;
  @observable ingredient_products: IngredientProductModel[] = []

  constructor(json?: CreateProductModel) {
    if (json)
      Object.assign(this, json);
    makeObservable(this)
  }
}

export enum ATTRIBUTE_TYPE {
  TYPE_TEXT = 'text',
  TYPE_SELECT = 'select',
  TYPE_MULTI_SELECT = 'multi_select',
  TYPE_DATE = 'date',
  TYPE_NUMERIC = 'numeric',
}

export enum DEFAULT_IMPORT_PRICE {
  default = 0
}

export class RangePriceSettingProduct {
  @observable unit?: ICountingUnit = new ICountingUnit();
  @observable from?: number = 0;
  @observable to?: number = 0;
  @observable price?: number = 0;
  @observable error_from?: string = undefined;
  @observable error_to?: string = undefined;
  @observable error_price?: string = undefined;

  constructor() {
    makeObservable(this)
  }
}

export class ObjectNameSettingPrice {
  @observable id?: number = undefined;
  @observable name?: string = undefined;
}

export class ObjectGroupSettingPrice {
  @observable object?: ObjectNameSettingPrice[] = [];
  @observable items?: ItemObjectSettingPrice[] = [];
  @observable range_price: RangePriceSettingProduct[] = [new RangePriceSettingProduct()]
  @observable unit_quick_price?: UnitsCreateProduct[] = [];
  @observable quick_sku?: string = undefined;
  @observable quick_barcode?: string = undefined;
  @observable error_object?: string = undefined;

  constructor() {
    makeObservable(this)
  }
}

export class ItemObjectSettingPrice {
  @observable image?: ImagesProductModel = undefined;
  @observable classify1?: ItemProductClassify = new ItemProductClassify();
  @observable items?: ItemObjectClassify[] = [];

  constructor() {
    makeObservable(this)
  }
}

export class ItemObjectClassify {
  @observable classify2?: ItemProductClassify = new ItemProductClassify();
  @observable units?: ItemUnitPriceObjectGroup[] = [];
  @observable sku?: string = undefined;
  @observable barcode?: string = undefined;
  @observable error_sku?: string = undefined;
  @observable error_barcode?: string = undefined;

  constructor() {
    makeObservable(this)
  }
}

export class ItemUnitPriceObjectGroup {
  @observable unit?: ICountingUnit = new ICountingUnit();
  @observable price?: number = 0;
  @observable error_price?: string = undefined;

  constructor() {
    makeObservable(this)
  }
}

export class ObjectOnlyUnitSettingPrice {
  @observable object?: ObjectNameSettingPrice[] = [];
  @observable units?: UnitsCreateProduct[] = [];
  @observable range_price: RangePriceSettingProduct[] = [new RangePriceSettingProduct()];
  @observable error_object?: string = undefined;

  constructor() {
    makeObservable(this)
  }
}

export class CreateProductSettingPriceModel {
  @observable detailProduct?: IProduct = undefined;
  @observable classify?: IProductClassify[] = [];
  @observable units?: UnitsCreateProduct[] = [];
  @observable create_unit: CreateNewUnitProduct = new CreateNewUnitProduct();
  @observable objects_with_classify: ObjectGroupSettingPrice[] = [];
  @observable objects: ObjectOnlyUnitSettingPrice[] = [];

  constructor(json?: CreateProductSettingPriceModel) {
    if (json)
      Object.assign(this, json);
    makeObservable(this)
  }
}

export class SettingPrintPrice {
  @observable is_total?: boolean = true;
  @observable is_logo?: boolean = true;
  @observable is_contact?: boolean = true;

  constructor() {
    makeObservable(this)
  }
}


export class ProductDetailModel {
  @observable id?: number;
  @observable name?: string;
  @observable sku?: string;
  @observable barcode?: string;
  @observable type?: string;
  @observable parent_id?: string;
  @observable logo?: string;
  @observable is_service?: BOOLEAN_ENUM;
  @observable description?: string;
  @observable categories?: {
    id: number;
    name: string;
  }[];
  @observable taxes?: ITax[]
  @observable image_ids?: number[];
  @observable video_ids?: number[];
  @observable price_settings?: IProductPriceSetting[];
  @observable counting_units?: ICountingUnit[];
  @observable counting_unit_exchanges?: number[];
  @observable options?: number[];
  @observable configurable_attributes?: IConfigurableAttributes[];
  @observable characteristics?: number[];
  @observable created_at?: string;
  @observable attribute_set?: { name: string; id: string; };
  @observable attributes?: ItemAttribute[];
  @observable has_price?: number;
  @observable recent_import_price?: string;
  @observable reference_export?: string;
  @observable reference_import?: string;
  @observable reference_packing?: string;
  @observable reference_checking?: string;
  @observable qty?: IIProductQty[];
  @observable ingredient_products: IngredientProductModel[] = []



  @observable cover?: string;
  @observable price?: number;
  @observable discount_percent?: number;
  @observable currency?: string;
  @observable vendors?: any;
  @observable factory?: any;
  @observable category_name?: string;
  @observable images?: IProductImage[];
  @observable priceimports?: IProductPriceImport;
  @observable pricesales?: IProductPriceImport;
  @observable saleable_qty?: IIProductQty;
  @observable inventory_qty?: IProductInventory[];
  @observable children?: IProduct[];
  @observable tier_price_settings?: any;
  @observable parent_product_id?: number;
  @observable is_inventory_initialized?: boolean;
  @observable imei?: string;
  @observable is_active?: BOOLEAN_ENUM;
  @observable number_inventory?: IProductInitInventory;// data create
  @observable qty_text?: string;
  @observable saleable_text?: string;
  @observable customer_groups?: IProductCustomerGroup;
  @observable partner_detail_url?: string;
  @observable custom_fields?: IProductCustomField[];

  @observable quantity?: number;

  @observable detailProductUpdate?: IProduct = undefined;
  @observable video?: VideoProductModel = undefined;
  @observable category?: number[] = [];
  @observable category_data?: any[] = [];
  @observable name_template?: string = undefined;
  @observable attributes_create?: ItemAttributeCreateProduct[] = [];
  @observable is_attribute_template: boolean = false;
  @observable classify?: IProductClassify[] = [];
  @observable units?: UnitsCreateProduct[] = [];
  @observable create_attribute: CreateAttributeTemplate = new CreateAttributeTemplate();
  @observable attributes_template?: ItemAttributeCreateProduct[] = [];
  @observable create_unit: CreateNewUnitProduct = new CreateNewUnitProduct();
  @observable create_box_template: CreateBoxTemplateUnit = new CreateBoxTemplateUnit();

  constructor() {
    makeObservable(this)
  }
}

export class VendorImportProportionModel {
  @observable vendor_id?: number = undefined;
  @observable vendor_name?: string = undefined;
  @observable image_ids?: number[] = [];
  @observable import_amount?: string = undefined;
  @observable percentage?: string = undefined;

  constructor() {
    makeObservable(this)
  }
}

interface MinWeightQtyDetail {
  qty?: number,
  counting_unit_id?: number,
  counting_unit_name?: string,
}

export class SellingOutputModel {
  @observable date?: number = undefined;
  @observable amount?: string = "0";
  @observable min_weight_qty?: number = 0;
  @observable min_weight_qty_detail?: MinWeightQtyDetail | null;

  constructor() {
    makeObservable(this)
  }
}

interface QtyChange {
  counting_unit_name: string;
  counting_unit_id: number;
  qty: number;
  price: number;
  importlist_id: number;
}

interface RemainingQty {
  qty: number;
  counting_unit_id: number;
  counting_unit_name: string;
}

export interface WarehouseHistoryModel {
  id: number;
  warehouse_id: number;
  changed_at: string;
  ref_object_type: number;
  ref_object_reason_type: number;
  ref_object_code: string;
  qty_changes: QtyChange[];
  remaining_qty: RemainingQty[];
  created_by_name?: string;
  ref_object_id?: number
}

export interface UnitWarehouseHistory {
  counting_unit_id: number;
  counting_unit_name: string;
  qty_change: number | null;
  remaining_qty: number | null;
  price: number | null;
  importlist_id: number | null;
}

export interface FormattedDataWarehouseHistory {
  id: number;
  warehouse_id: number;
  changed_at: string;
  ref_object_type: number;
  ref_object_reason_type: number;
  ref_object_code: string;
  unit: UnitWarehouseHistory[];
  created_by_name?: string;
  ref_object_id?: number;
}

export interface CountingUnit {
  counting_unit_id: number;
  counting_unit_name: string;
  qty: number;
}

export interface QtyDetail {
  available: CountingUnit[] | null;
  saleable: CountingUnit[] | null;
  waiting_export: CountingUnit[] | null;
  up_coming: CountingUnit[] | null;
}

export interface Warehouse {
  warehouse_id: number;
  warehouse_name: string;
  qty_detail: QtyDetail;
}

export interface Product {
  product_id: number;
  qty: Warehouse[];
}

export interface FormattedCountingUnit {
  counting_unit_id: number;
  counting_unit_name: string;
  available: number;
  saleable: number;
  waiting_export: number;
  up_coming: number;
}

export interface FormattedWarehouse {
  warehouse_id: number;
  warehouse_name: string;
  qty_detail: FormattedCountingUnit[];
}

export interface FormattedProduct {
  product_id: number;
  qty: FormattedWarehouse[];
}