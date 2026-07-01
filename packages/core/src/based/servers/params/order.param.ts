import { makeObservable, observable } from "mobx";
import { BUYER_FOR, IPOS, IWarehouseAddress, InCommingPlanModel, ORDER_TYPE, ShippingVendorAccountModel, SpendingPlanModel, TaxAddressModel } from "../../../models";
import { AddressModel, ShippingAddressModel } from "../../../models/address-model";
import { SALE_APPROVAL_STATE } from "./order-detail.param";
import { ICountingUnit, IProduct, ITax } from "./product.param";

export interface IOrderFilter {
  ids?: string;
  code?: string;
  status?: string;
  payment_status?: number;
  transfer_status?: number;
  from?: string;
  to?: string;
  include?: string;
  exclude_ids?: string | number;
  inventory_checking_status?: string | number;
  inventory_export_status?: string | number;
  packing_status?: string | number;
  required_hold?: number;
  hold_type?: string;
  include_hold?: number;
  date_filter_type?: any;
  is_payment_done?: number;
  lead_ids?: number | string; // Number trong trường hợp filter 1 id
  customer_ids?: number | string; // Number trong trường hợp filter 1 id
  ccl_processing_status?: number | string;
}

export interface IOrderSort { }

export interface IOrderResponse {
  data: IOrder[];
}

export enum OrderType {
  TYPE_POS = 1,
  TYPE_TELESALES = 2,
  TYPE_COD = 3,
  TYPE_RESELLER = 4,
  TYPE_PARTNER = 5,
  ALL = 0,
}

export class IOrderParam {
  id?: number;
  code?: string;
  value_total?: number;
  grand_total?: number;
  status?: string;
  payment_method?: string;
  pay_type?: ORDER_PAY_TYPE;
  deposit_type?: string;
  currency_code?: string;
  deposit_amount?: string;
  discount_amount?: number = 0
  tax_address_id?: number;
  buyer_name?: string;
  buyer_email?: string;
  buyer_phone_number?: string;
  buyer_address?: string;
  buyer_note?: string;
  buyer_province_gso_id?: any;
  buyer_district_gso_id?: any;
  buyer_ward_gso_id?: any;
  buyer_address_info?: AddressModel;
  shipping_to_name?: string;
  shipping_to_email?: string;
  shipping_to_phone_number?: string;
  shipping_to_address?: string;
  shipping_to_province_gso_id?: any;
  shipping_to_district_gso_id?: any;
  shipping_to_ward_gso_id?: any;
  lead_id?: number;
  created_at?: string;
  assign_at?: string;
  assign_by_id?: number;
  assign_by_name?: string;
  assign_to_warehouse_id?: number;
  sales_order_items?: ISaleOrderItem[];
  is_hold_inventory_checking?: boolean;
  hold_inventory_checking_at?: string;
  is_hold_inventory_export?: boolean;
  hold_inventory_export_at?: string;
  is_hold_packing?: boolean;
  hold_packing_at?: string;
  payment_confirmation_status_title?: string;
  payment_confirmation_status?: number;
  payment_status_title?: string;
  payment_status?: number;
  total_bill_amount?: number;
  total_bill_done_amount?: number;
  total_confirm_done_amount?: number;
  url_detail?: string;
  payment_method_id?: number;
  money_account_id?: number;
  ccl_processing_status?: number;
  ccl_processing_status_title?: string;
  ccl_processing_url?: string;
  customer_id?: number;
  is_receive_at_store?: boolean;
  ship_vendor_code?: string;
  ship_vendor_id?: number;
  is_free_ship?: boolean;
  coupon?: string;
  sale_promotion?: string;
  deposit_meta_data?: IOrderDepositMetaData[];
  order_deposit?: IOrderDeposit = new IOrderDeposit();
  customer_group_id?: number;
  created_by_id?: number;
  created_by_name?: string;
  ship_later?: boolean;
  is_pos_order?: any;
  warehouse_id?: number;
  paynow?: boolean;
  shipping_type?: SHIPPING_TYPE;
  shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE;
  receive_at_pos_id?: number;
  shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE;
  shipping_fee_for_buyer?: number;
  shipping_fee_for_seller?: number;
  shipping_fee_in_separate_bill?: boolean;
  shipping_address?: AddressModel;
  tax_total?: number;
  state?: STATE_PROCESSING_ORDER_ASSIGN;
  warehouse_info?: IWarehouseAddress;
  warehouse_processing_state?: WAREHOUSE_PROCESSING_STATE;
  type?: ORDER_TYPE[];
  pos_id?: number;
  pos_info?: IPOS;
  customer_group_info?: {
    id?: number,
    name?: string,
    description?: string,
    avatar?: string
  };
  payment_refer_code?: string;
  shipping_fee?: number;
  receive_at_warehouse_info?: IWarehouseAddress;

}


export class IOrder {
  id?: number;
  code?: string;
  value_total?: number;
  grand_total?: number;
  status?: ORDER_STATUS_LEFICYCLE;
  payment_method?: string;
  pay_type?: ORDER_PAY_TYPE;
  deposit_type?: string;
  currency_code?: string;
  deposit_amount?: string;
  discount_amount?: number = 0
  tax_address_id?: number;
  buyer_name?: string;
  buyer_email?: string;
  buyer_phone_number?: string;
  buyer_address?: string;
  buyer_note?: string;
  shipping_to_name?: string;
  shipping_to_email?: string;
  shipping_to_phone_number?: string;
  shipping_to_address?: string;
  lead_id?: number;
  created_at?: string;
  assign_at?: string;
  assign_by_id?: number;
  assign_by_name?: string;
  assign_to_warehouse_id?: number;
  sales_order_items?: ISaleOrderItem[];
  is_hold_inventory_checking?: boolean;
  hold_inventory_checking_at?: string;
  is_hold_inventory_export?: boolean;
  hold_inventory_export_at?: string;
  is_hold_packing?: boolean;
  hold_packing_at?: string;
  payment_confirmation_status_title?: string;
  payment_confirmation_status?: number;
  payment_status_title?: string;
  payment_status?: number;
  total_bill_amount?: number;
  total_income_amount?: number; // Tổng tiền 
  total_amount_collected?: number; //Tổng tiền đã thu được
  total_bill_done_amount?: number;
  total_confirm_done_amount?: number;
  url_detail?: string;
  payment_method_id?: number;
  money_account_id?: number;
  ccl_processing_status?: number;
  ccl_processing_status_title?: string;
  ccl_processing_url?: string;
  customer_id?: number;
  is_receive_at_store?: boolean;
  ship_vendor_code?: string;
  ship_vendor_id?: number;
  is_free_ship?: boolean;
  coupon?: string;
  sale_promotion?: string;
  deposit_meta_data?: IOrderDepositMetaData[];
  order_deposit?: IOrderDeposit = new IOrderDeposit();
  customer_group_id?: number;
  created_by_id?: number;
  created_by_name?: string;
  ship_later?: boolean;
  is_pos_order?: any;
  warehouse_id?: number;
  paynow?: boolean;
  shipping_type?: SHIPPING_TYPE;
  shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE;
  receive_at_pos_id?: number;
  shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE;
  shipping_fee_for_buyer?: number;
  shipping_fee_for_seller?: number;
  shipping_fee_in_separate_bill?: boolean;
  shipping_address?: ShippingAddressModel | any;
  tax_total?: number;
  state?: STATE_PROCESSING_ORDER_ASSIGN;
  warehouse_info?: IWarehouseAddress;
  warehouse_processing_state?: WAREHOUSE_PROCESSING_STATE;
  type?: ORDER_TYPE[];
  pos_id?: number;
  pos_info?: IPOS;
  customer_group_info?: {
    id?: number,
    name?: string,
    description?: string,
    avatar?: string
  };
  payment_refer_code?: string;
  shipping_fee?: IShippingFee;
  shipping_vendor?: ShippingVendorAccountModel;
  tax_address?: TaxAddressModel;
  time_end?: string;
  time_start?: string;
  sale_approval_state?: SALE_APPROVAL_STATE;
  receive_at_warehouse_info?: IWarehouseAddress;
  receive_at_pos_info?: IPOS;
  buyer_address_info?: AddressModel | AddressInfoModel | any;
  income_plan?: InCommingPlanModel[]
  income?: InCommingPlanModel[]
  expense?: SpendingPlanModel[]
  expense_plans?: SpendingPlanModel[]
  order_code?: string
  is_payment_done?: ORDER_PAYMENT_STATUS_GROUPS
  approval_configs?: OrderApproveConfig
  warehouse_action?: number[]
  buyer_info?: AddressInfoModel;
  object_export_info?: any;
}


export class OrderApproveConfig {
  order_need_approval?: number // 1: cần phê duyệt, 0: không cần phê duyệt
  price_editable?: number
  shipping_address_editable?: number
  tax_address_editable?: number
}


export class IOrderRefbyIncomePlan extends IOrder {
  expected_amount?: number //tổng tiền theo kế hoạch thu
  collected_amount?: number // đã thu theo phiếu thu

  constructor() {
    super()
  }
}

export class IShippingFee {
  buyer_fee?: string;
  seller_fee?: string;
  order_id?: number;
  ship_vendor_id?: number;
  total_fee?: string;
}

export type IDebt = {
  debt0To30: number,
  debt31To60: number,
  debt61To90: number,
  debt91To120: number,
  debt121To150: number,
  debtOver150: number,
  totalDebt: number,
}

//Bộ trạng thái cho người pohân đơn hàng
export enum STATE_PROCESSING_ORDER {
  STATE_NEW = 1,
  STATE_ASSIGNED = 2,
  STATE_REJECTED = 3,
  STATE_REVOKED = 4,
  STATE_CANCELLED = 5,
}

export enum ORDER_STATUS_LEFICYCLE {
  NEW = "NEW", // đơn hàng mới
  CANCELED = "CANCELED", // đơn hàng đã hủy
  DONE = "DONE", // đơn hàng đã hoàn thành ( note: trạng thái backend cần xem lại, không sử dụng)
}

export enum ORDER_PAYMENT_STATUS_GROUPS {
  DONE = "DONE",
  NOT_DONE = "NOT_DONE",
}

//Bộ trạng thái cho người pohân đơn hàng
export enum STATE_PROCESSING_ORDER_ASSIGN {
  ALL = 0,
  STATE_NEW = 1,  // Mới
  STATE_WAITING_RESPONSE = 2, // Chờ phản hồi
  STATE_REJECTED = 3, // Đã từ chối
  STATE_REVOKED = 4, // Đã thu hồi
  STATE_ACCEPTED = 5, // Đã tiếp nhận
  STATE_CANCELLED = 6, // Đã hủy
  STATE_DONE = 7 //hoàn thành
}

//bộ trạng thái cho người tiếp nhận đơn hàng
export enum WAREHOUSE_PROCESSING_STATE {
  ALL = 0,
  WAREHOUSE_PROCESSING_STATE_NEW = 1, // State mới của nhân viên xử lý đơn hàng
  WAREHOUSE_PROCESSING_STATE_REJECTED = 2, // State "Đã từ chối" của nhân viên xử lý đơn hàng
  WAREHOUSE_PROCESSING_STATE_PROCESSING = 3, //   
  WAREHOUSE_PROCESSING_STATE_WAITING = 4, // State "Chờ tiếp nhận" của nhân viên xử lý đơn hàng
  WAREHOUSE_PROCESSING_STATE_ACCEPTED = 5, // State "Đã tiếp nhận" của nhân viên xử lý đơn hàng
  WAREHOUSE_PROCESSING_STATE_REVOKED = 6, // State "Đã được thu hồi" của nhân viên xử lý đơn hàng (khi nhân viên thu hồi đơn hàng không bàn giao kho xử lý nữa)
  WAREHOUSE_PROCESSING_STATE_DONE = 7 // State "Hoàn thành" của nhân viên xử lý đơn hàng
}

export class IQuantityCreateOrder {
  qty_ordered?: number;
  counting_unit_id?: number;
  counting_unit_name?: string;
  price?: number;
  real_price?: number;
}

export class InvoiceVATExtend extends AddressModel {
  tax_code?: string;
  company_name?: string;
  email?: string;
}

export class IOrderCreateV3 {
  order!: IOrderParam;
  order_deposit!: IOrderDeposit;
  sale_order_items: ISaleOrderItem[] = [];
  lead_level_id?: number;
  ship_later?: boolean;
  shipping_address?: IShippingOrder;
  buyer_info?: AddressModel;
  buyer_for_info?: AddressModel;
  payment?: IPaymentOrder;
  object_export_info?: AddressModel;
  invoice_vat?: InvoiceVATExtend;
  shipping_fee?: IShippingFeeV2;
}

export class IShippingFeeV2 {
  shipping_type?: string;
  shipping_fee_total?: number;
  ship_vendor_rule?: number; //id chính sách vận chuyển
  ship_vendor_id?: number; //id đối tác vận chuyển
  pay_type?: "BUYER" | "SELLER" | "BOTH"; //BUYER: Người mua trả, SELLER: Người bán trả, BOTH: Chia phí
  pay_info?: {
    shipping_fee_for_buyer?: number
    shipping_fee_for_seller?: number
    shipping_fee_for_buyer_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE; //1: trả trực tiếp cho đối tác vận chuyển, 2: Trả cho người bán
    shipping_fee_in_separate_bill?: number //0: ko tách phiếu thu, 1: tách phiếu thu
  }
}

export class IPaymentOrder {
  type?: ORDER_PAY_TYPE;//thanh toán nhiều kỳ hay 1 lần
  paynow?: boolean; //false: Chưa thanh toán
  deposit?: {
    amount?: number;
    pay_date?: string;
    return_type?: string;
    pay_type?: string;
    return_date?: string;
  };
  times?: { amount?: number, pay_date?: string }[]
}

export class IOrderCreate {
  order!: IOrderParam;
  order_deposit!: IOrderDeposit;
  sale_order_items: ISaleOrderItem[] = [];
  lead_level_id?: number;
  ship_later?: boolean;
  shipping_address?: AddressModel;
  buyer_address_info?: AddressModel;
  payment_plans?: any;
}

export enum ORDER_SHIPPING_TYPE {
  ADDRESS = 1,
  RELATIONSHIP = 2,
  COMPANY = 3,
  AT_STORE = 4,
  AT_WAREHOUSE = 5,
  ONLINE = 6,
}
export interface IShippingOrder {
  type?: ORDER_SHIPPING_TYPE;
  address_infor?: ShippingAddressModel;
}

export interface IOrderPost {
  grand_total: number;
  payment_method: string;
  pay_type?: string;
  deposit_type?: string;
  currency_code?: string;
  deposit_amount?: string;
  discount_amount?: string;
  buyer_name: string;
  buyer_email?: string;
  buyer_phone_number?: string;
  buyer_address?: string;
  buyer_note?: string;
  shipping_to_name?: string;
  shipping_to_email?: string;
  shipping_to_phone_number?: string;
  shipping_to_address?: string;
}

export class ISaleOrderItem {
  product?: IProduct;
  id?: number;
  name?: string;
  barcode?: string;
  order_id?: number;
  // price?: number;
  // qty_ordered?: number;
  // real_price?: number;
  partner_price?: number; // giá của CTV dùng để hiển thị và tính toán thu nhập của CTV
  sku?: string;
  product_id?: number;// id để phân biệt sản phẩm trong đơn hàng (được tạo ra từ id sản phẩm và chuỗi kí tự random)
  // counting_unit_id?: number;
  // counting_unit_name?: string;
  cover?: string;
  discount?: number;
  taxes?: ITax[];
  tax_amount?: number;
  child_id?: number;
  parent_id?: number;
  super_attributes?: number[];
  image_ids?: number[];
  counting_units?: ICountingUnit[];
  quantity?: IQuantityCreateOrder[] = [];
  characteristics?: number[];
}

export interface IOrderHolData {
  orders: string;
  hold_type: string;
  include?: string;
}

export interface IOrderMetaData {
  order: IOrder;
}

export class IOrderHandOver {
  order_ids?: number[];
  warehouse_id?: number
}

export class IOrderRevoke {
  order_ids?: number[];
  reason?: string;
  reason_type?: REJECT_REASON_TYPE
}

export class IOrderReject {
  order_id?: number;
  reason?: string;
  reason_type?: REJECT_REASON_TYPE
}

export enum REJECT_REASON_TYPE {
  REJECT_REASON_TYPE_STOP_SELLING = 2,
  REJECT_REASON_TYPE_HIGH_SHIPPING_FEE = 3,
  REJECT_REASON_TYPE_OTHER = 4,
}

export interface ICclPlan {
  active_at?: string;
  expire_at?: string;
  name?: string;
  sku?: string;
  image?: string;
}

export interface ICclAccount {
  name?: string;
  email?: string;
  email_verified?: boolean;
  phone?: string;
  phone_verified?: boolean;
  bank_id?: string;
  cloudclass_id?: string;
  contact_id?: string;
  created_by?: string;
  created_at?: string;
  last_login?: string;
  account_type?: string;
  plans?: ICclPlan[];
}

export interface ICclDuplicateInfo {
  customer?: any;
  lms_account_created_at?: string;
  items?: ICclAccount[];
}

export interface ICclOverrideData {
  name?: string;
  email?: string;
  phone?: string;
  account_type?: string;
}

export interface ICclProcessing {
  customer_id?: number;
  override_to_bank_id?: string;
  override_options?: string;
  override_option_meta_data?: string[];
  override_data?: ICclOverrideData;
  main_bank_id?: string;
  main_cloudclass_id?: string;
  order_id?: number;
  email?: string;
  phone_number?: string;
  process_option?: any;
}

export class IOrderDepositMetaData {
  times?: number;
  date?: string;
  price?: number;
  remainMoney?: number;
}

export class IOrderDeposit {
  refund_type?: ORDER_REFUND_TYPE;
  amount?: number;
  refund_at?: string;
}

export interface IOrderCheckQuantityProduct {
  id: number;
  qty_data: { [unit_id: number]: number };
}

export interface IOrderCheckQuantity {
  warehouse_id: number;
  products: IOrderCheckQuantityProduct[];
}

export interface IOrderCheckQuantityResponse {
  [product_id: number]: {
    qty_checking_status: boolean;
    lacking_qty: {
      [unit_id: number]: number;
    };
  };
}

export enum PERSON_PAY_SHIPPING_FEE {
  SELLER = 'SELLER',
  BUYER = 'BUYER'
}

export enum SHIPPING_TYPE {
  AT_STORE = 'AT_STORE', // Nhận tại cửa hàng
  BY_VENDOR = 'BY_VENDOR', // Giao hàng tận nơi
  NOT_HANDLE = 'NOT_HANDLE', // Không xử lý
  AT_WAREHOUSE = "AT_WAREHOUSE" // Nhận tại kho
}

export enum SHIPPING_FEE_PAY_TYPE {
  SELLER = 'SELLER',
  BUYER = 'BUYER',
  BOTH = 'BOTH',
}

export enum SHIPPING_FEE_BUYER_PAY_FOR_TYPE {
  SELLER = 'SELLER',
  SHIP_VENDOR = 'SHIP_VENDOR',
}


export const PAYMENT_ALL = 1;
export const PAYMENT_PARTIAL = 2;

export const FILTER_DISPLAY_OPTION = {
  SALE_STATUS: 'SALE_STATUS',
  STOCK_STATUS: 'STOCK_STATUS',
  TRANSFER_STATUS: 'TRANSFER_STATUS',
  PAYMENT_STATUS: 'PAYMENT_STATUS',
};

export const ORDER_STATUS = {
  NEW: 'NEW',
  CANCELED: 'CANCELED',
};

export const ORDER_INVENTORY_CHECKING_STATUS = {
  DEFAULT: 1,
  NEW: 2,
  CHECKING: 3,
  CHECKED: 4,
  CHECKED_MISSING: 5,
  CHECKED_NEED_IMPORT: 6,
};

export const ORDER_INVENTORY_EXPORT_STATUS = {
  DEFAULT: 1,
  NEW: 2,
  EXPORTING: 3,
  EXPORTED: 4,
  EXPORTED_PARTLY: 5,
};

export const ORDER_PACKING_STATUS = {
  DEFAULT: 1,
  NEW: 2,
  PACKING: 3,
  PACKED: 4,
};

export const ORDER_PAYMENT_STATUS = {
  NEW: 1,
  IN_PROGRESS: 2,
  DONE: 3,
  EMPTY: 4,
};

export const ORDER_PAYMENT_METHOD = {
  COD: 'COD',
  ATM: 'ATM',
  BANK_TRANSFER: 'BANK_TRANSFER',
};

export const ORDER_META_DATA_KEY = 'order-meta-data';
export const BILL_ORDER_COLLECT_MONEY_KEY = 'bill-order-collect-money';

export const ORDER_CLOUD_CLASS_PROCESSING_STATUS = {
  NEW: 1,
  IN_PROGRESS: 2,
  DONE: 5,
  O_PRODUCT_ERROR: 3,
  CLOUD_CLASS_ERROR: 4,
};

export enum ORDER_CCL_DUPLICATION_PROCESS_OPTION {
  OVERRIDE = 'OVERRIDE',
  NEW = 'NEW'
}

export enum ORDER_CCL_DUPLICATION_OVERRIDE_OPTION {
  EMAIL = 'email',
  PHONE = 'phone',
  ACCOUNT_TYPE = 'account_type',
  PLANS = 'plans'
}

export const ORDER_CCL_DUPLICATION_OVERRIDE_OPTION_DATA = [
  { value: ORDER_CCL_DUPLICATION_OVERRIDE_OPTION.PHONE, text: 'Số điện thoại' },
  { value: ORDER_CCL_DUPLICATION_OVERRIDE_OPTION.EMAIL, text: 'Email' },
  { value: ORDER_CCL_DUPLICATION_OVERRIDE_OPTION.PLANS, text: 'Gói cước thêm' },
  { value: ORDER_CCL_DUPLICATION_OVERRIDE_OPTION.ACCOUNT_TYPE, text: 'Loại tài khoản' },
];

export enum OPTION_PAYOFF {
  NOW = 'NOW',
  DAY = 'DAY',
}


export enum OPTION_BACKDEPOSIT {
  END = 'same_last_time',
  DAY = 'specific_date',
}

export enum OPTION_PAYMENT_ONE_DEPOSIT_TYPE {
  NOW = 'now',
  DAY = 'specific_date',
}


export enum OPTION_TIME_PAYMENT_DEPOSIT {
  NOW = 'now',
  FIRST_DEPOSIT = 'same_first_time',
  DAY = 'specific_date',
}

export enum ORDER_PAY_TYPE {
  PAYOFF = 'PAY_OFF',
  DEPOSIT = 'DEPOSITS',
  NO_PAY = 'NO_PAY',
  MULTIPLE = 'MULTIPLE'
}

export enum ORDER_REFUND_TYPE {
  REFUND_DEPOSITS_WHEN_PAY_OFF = 'REFUND_DEPOSITS_WHEN_PAY_OFF',
  REFUND_DEPOSITS = 'REFUND_DEPOSITS',
}

export const MIN_DEPOSIT_TIMES = 1;
export const MAX_DEPOSIT_TIMES = 4;

export enum DEPOSIT_PICKUP_DATE_VALUES {
  TODAY = 0,
  NEXT_TWO_DAYS = 2,
  NEXT_WEEK = 7,
  NEXT_TEN_DAYS = 10,
  NEXT_MONTH = 30,
}

export const DEPOSIT_PICKUP_DATE_OPTIONS = [
  {
    id: DEPOSIT_PICKUP_DATE_VALUES.TODAY,
    text: 'Hôm nay',
  },
  {
    id: DEPOSIT_PICKUP_DATE_VALUES.NEXT_TWO_DAYS,
    text: '2 ngày sau',
  },
  {
    id: DEPOSIT_PICKUP_DATE_VALUES.NEXT_WEEK,
    text: '1 tuần sau',
  },
  {
    id: DEPOSIT_PICKUP_DATE_VALUES.NEXT_TEN_DAYS,
    text: '10 ngày sau',
  },
  {
    id: DEPOSIT_PICKUP_DATE_VALUES.NEXT_MONTH,
    text: '1 tháng sau',
  },
];

export const DEPOSIT_PICKUP_MONEY_OPTIONS = [
  {
    id: 500000,
    text: '500,000',
  },
  {
    id: 1000000,
    text: '1,000,000',
  },
  {
    id: 5000000,
    text: '5,000,000',
  },
  {
    id: 10000000,
    text: '10,000,000',
  },
];

export const DEFAULT_DISPLAY_QUICK_SELECT_VALUE = 2;

export const ORDER_PRINTING_TITLE_PREFIX = 'Hoa_don_ban_hang_';

export enum ORDER_CONFIG_KEY {
  LINE_SEPARATION = 'line_separation',
  SUGGEST_MONEY = 'suggest_money',
  AUTO_PRINT_INVOICE = 'auto_print_invoice',
}

// pos order config
export const POS_ORDER_CONFIG_KEY_STORAGE = 'pos_order_config';

export const DEFAULT_POS_ORDER_CONFIG = {
  [ORDER_CONFIG_KEY.LINE_SEPARATION]: false,
  [ORDER_CONFIG_KEY.SUGGEST_MONEY]: true,
  [ORDER_CONFIG_KEY.AUTO_PRINT_INVOICE]: true,
};

export type POSOrderConfigType = typeof DEFAULT_POS_ORDER_CONFIG;

export const POS_ORDER_CONFIG_OPTIONS = [
  {
    key: ORDER_CONFIG_KEY.LINE_SEPARATION,
    text: 'Tách dòng sản phẩm',
  },
  {
    key: ORDER_CONFIG_KEY.SUGGEST_MONEY,
    text: 'Gợi ý tiền khách đưa',
  },
  {
    key: ORDER_CONFIG_KEY.AUTO_PRINT_INVOICE,
    text: 'Tự động in hoá đơn sau khi thanh toán',
  },
];

// sale order config
export const SALE_ORDER_CONFIG_KEY_STORAGE = 'sale_order_config';

export const DEFAULT_SALE_ORDER_CONFIG = {
  [ORDER_CONFIG_KEY.LINE_SEPARATION]: false,
};

export type SaleOrderConfigType = typeof DEFAULT_SALE_ORDER_CONFIG;


export class AccountantConfirmBillModel {
  confirmation_status!: CONFIRMATION_STATUS;
  payment_date_by_acc!: string; //"YYYY-MM-DD",
  real_amount_by_acc!: number;
  real_payment_date!: string; //"YYYY-MM-DD",
  reason?: string;
}

export enum CONFIRMATION_STATUS {
  ALL = 0,
  CONFIRMATION_STATUS_NEW = 1, // Chờ đối soát
  CONFIRMATION_STATUS_DONE = 2, // Đối soát thành công
  CONFIRMATION_STATUS_NEED_CHECK = 3, // Cần xác minh lại
  CONFIRMATION_STATUS_FAILED = 4//đối soast thất bại
}

export const dataDelivery = [
  {
    id: SHIPPING_TYPE.AT_STORE,
    name: "at_store",
  },
  {
    id: SHIPPING_TYPE.BY_VENDOR,
    name: "by_vendor",
  },
  {
    id: SHIPPING_TYPE.AT_WAREHOUSE,
    name: "at_warehouse",
  },
  // {
  //   id: SHIPPING_TYPE.NOT_HANDLE,
  //   name: "not_handle",
  // },
]

export const dataPeoplePaymentShipping = [
  {
    id: SHIPPING_FEE_PAY_TYPE.BUYER,
    name: "buyer_pay_shipping",
  },
  {
    id: SHIPPING_FEE_PAY_TYPE.SELLER,
    name: "saler_pay_shipping",
  },
  {
    id: SHIPPING_FEE_PAY_TYPE.BOTH,
    name: "both"
  },
]

export const datFeeShippingFor = [
  {
    id: SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SHIP_VENDOR,
    name: "fee_to_vendor",
  },
  {
    id: SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER,
    name: "fee_to_seller",
  },
]
export const dataPaymentType = [
  {
    type: ORDER_PAY_TYPE.PAYOFF,
    name: "one",
  },
  {
    type: ORDER_PAY_TYPE.MULTIPLE,
    name: "multi",
  },
  {
    type: ORDER_PAY_TYPE.NO_PAY,
    name: "no_pay",
  },
]

export const dataBackDeposit = [
  {
    type: OPTION_BACKDEPOSIT.END,
    name: 'back_deposit_end',
  },
  {
    type: OPTION_BACKDEPOSIT.DAY,
    name: 'back_deposit_day',
  },
]

export const dataTimePaymentDeposit = [
  {
    type: OPTION_TIME_PAYMENT_DEPOSIT.NOW,
    name: 'payment_deposit_now',
  },
  {
    type: OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT,
    name: 'payment_deposit_same_first_day',
  },
  {
    type: OPTION_TIME_PAYMENT_DEPOSIT.DAY,
    name: 'payment_enter_day',
  },
]

export const paymentOneDepositType = [
  {
    type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW,
    name: 'pay_now',
  },
  {
    type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.DAY,
    name: 'payment_enter_day',
  },
]

export const dataBackDepositMulti = [
  {
    type: OPTION_BACKDEPOSIT.END,
    name: "plan_end",
  },
  {
    type: OPTION_BACKDEPOSIT.DAY,
    name: 'back_deposit_day',
  },
]

export const dataTimePaymentDepositMulti = [
  {
    type: OPTION_TIME_PAYMENT_DEPOSIT.NOW,
    name: 'payment_deposit_now',
  },
  {
    type: OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT,
    name: 'payment_deposit_first_day',
  },
  {
    type: OPTION_TIME_PAYMENT_DEPOSIT.DAY,
    name: 'payment_enter_day',
  },
]


export class AddressInfoModel {
  @observable ref_address_id?: number = undefined
  @observable id?: number = undefined
  @observable lead_id?: number = undefined
  @observable customer_id?: number = undefined
  @observable name?: string = undefined
  @observable phone_number?: string = undefined
  @observable province_gso_id?: string | number = undefined
  @observable province?: string = undefined
  @observable district_gso_id?: string | number = undefined
  @observable district?: string = undefined
  @observable ward_gso_id?: string | number = undefined
  @observable ward?: string = undefined
  @observable address?: string = undefined
  @observable type?: BUYER_FOR = undefined
  @observable is_default?: number | 0 | 1 = undefined;
  @observable is_default_meeting?: number | 0 | 1 = undefined;
  @observable is_default_shipping?: number | 0 | 1 = undefined;
  @observable lat?: string = undefined;
  @observable lng?: string = undefined;
  @observable note?: string = undefined;
  @observable created_at?: string = undefined

  constructor() {
    makeObservable(this)
  }
}
