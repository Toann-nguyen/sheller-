import { makeObservable, observable } from "mobx";
import { AddressModel, ContractsModel, IPOS, ORDER_TYPE } from "../../../models";
import { ISaleOrderItem, ORDER_PAY_TYPE, ORDER_PAYMENT_STATUS_GROUPS, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE, STATE_PROCESSING_ORDER_ASSIGN, WAREHOUSE_PROCESSING_STATE } from "./order.param";
import { CreateInComePlanDataModel } from "./planning-receipt-bill.param";

export class IOrderV3 {
    @observable id?: number;
    @observable type?: ORDER_TYPE[]; //loai don hang (pos/telesales)
    @observable code?: string; //Ma don hang
    @observable value_total?: number; //Tong gia tri don hang
    @observable state?: STATE_PROCESSING_ORDER_ASSIGN; //Chiều từ xử lý đơn nhìn vào
    @observable warehouse_processing_state?: WAREHOUSE_PROCESSING_STATE; //Chiều từ kho nhìn vào đơn hàng
    @observable is_pos_order?: number;
    @observable pos_id?: number; //ID cua POS
    @observable pos_info?: IPOS; //Thong tin POS
    @observable buyer_info?: AddressModel;   //Thong tin khach hang
    @observable buyer_for_info?: IBuyerForInfo; //Thong tin người mua cho
    @observable shipping_address?: IShippingAddress; //Thong tin dia chi giao hang
    @observable sale_order_item_total?: number; //Tong so luong san pham
    @observable created_by_id?: number; //ID nguoi tao
    @observable created_by_name?: string; //Ten nguoi tao   
    @observable created_at?: string; //Ngay tao
    @observable assign_to_warehouse_id?: number; //ID kho xử lý
    @observable assign_to_warehouse_info?: IWarehouseInfo; //Thong tin kho xử lý
    @observable is_payment_done?: ORDER_PAYMENT_STATUS_GROUPS; //Trạng thái thanh toán
    @observable sales_order_items?: ISaleOrderItem[]; //Danh sach san pham trong don hang
    @observable sale_approval_state?: SALE_APPROVAL_STATE_V3; //Trạng thái phê duyệt
    @observable approval_configs?: OrderApproveConfigV3;
    @observable pay_type?: ORDER_PAY_TYPE;
    @observable task_info?: ITASK_INFO[];
    @observable assign_by?: string;
    @observable assign_at?: string;
    @observable shipping_type?: SHIPPING_TYPE; //'AT_STORE': Nhận tại cửa hàng BY_VENDOR': Giao hàng tận nơi 'NOT_HANDLE': Không xử lý "AT_WAREHOUSE": Nhận tại kho
    @observable warehouse_action?: number[]; //Cac hanh dong cua kho    @observable 
    @observable shipping_action?: number[]; //Cac hanh dong cua van chuyen,
    @observable payment_action?: number[];
    constructor() {
        makeObservable(this);
    }

}

export class OrderApproveConfigV3 {
    order_need_approval?: number // 1: cần phê duyệt, 0: không cần phê duyệt
    price_editable?: number
    shipping_address_editable?: number
    tax_address_editable?: number
}

export class IOrderDetailV3 extends IOrderV3 {
    @observable grand_total?: number; //Tong gia tri don hang (chua tinh Vat)
    @observable tax_total?: number; //Tong tien thue
    @observable discount_amount?: number; //Tong tien giam gia
    @observable object_export_info?: IObjectExportInfo;
    @observable shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE; //Phí ship ai trả (SELLER: Nguyên bên bán trả, BUYER: Nguyên bên mua trả, BOTH: Chia đều)
    @observable shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE; //SELLER: , SHIP_VENDOR:
    @observable shipping_fee?: IShippingFeeOrderDetailV3;
    @observable income_plan?: CreateInComePlanDataModel[] = []; // Ke hoach thu
    @observable income?: any[]; // Phieu thu
    @observable expense?: any[]; // Phieu chi
    @observable ship_vendor_id?: number; //id đối tác vận chuyển
    @observable shipping_vendor?: IShippingVendor; //Thong tin doi tac van chuyen

    @observable approved_info?: IApprovedInfo; //Thong tin nguoi duyet

    @observable data_contracts?: ContractsModel[] = [];
    @observable selected_contracts?: ContractsModel[] = [];
    @observable total_money_in_plan_unCancel?: number = 0;

    @observable error_total_plan?: string = undefined

    constructor() {
        super();
        makeObservable(this);
    }

    get totalMoneyUncollectionCompareToPlan() {
        return Number(this.value_total) - Number(this.total_money_in_plan_unCancel) || 0
    }

    get totalActualMoneyInBill() {
        if (this.income && this.income.length > 0) {
            return this.income?.reduce((total, item) => total + Number(item.amount), 0)
        }
        return 0
    }

    get totalMoneyInColectionPlan() {
        if (this.income_plan && this.income_plan.length > 0) {
            return this.income_plan?.reduce((total, item) => total + Number(item.expect_bill_amount), 0)
        }
        return 0
    }

    get totalUnColectionMenyPlan() {
        return Number(this.value_total) - Number(this.totalMoneyInColectionPlan)
    }

    get totalUnColectionMoneyInBill() {
        return Number(this.value_total) - Number(this.totalActualMoneyInBill)

    }

}

export class IOrderDebt {
    debt0To30?: number = 0;
    debt31To60?: number = 0;
    debt61To90?: number = 0;
    debt91To120?: number = 0;
    debt121To150?: number = 0;
    debtOver150?: number = 0;
    totalDebt?: number = 0
}

//Thong tin kho xu ly
class IWarehouseInfo {
    id?: number;
    name?: string;
    managed_by_id?: number;
    managed_by_name?: string;
    phone_number?: string;
    address?: string;
    description?: string;
    is_active?: number;
    is_default?: number;
    province_id?: number;
    district_id?: number;
    ward_id?: number;
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string;
    lastest_update_by_id?: number;
    lastest_update_by_name?: string;
    lastest_update_at?: string;
    deleted_by_id?: number;
    deleted_by_name?: string;
    deleted_at?: string;
    province?: string;
    province_gso_id?: string;
    district?: string;
    district_gso_id?: string;
    ward?: string;
    ward_gso_id?: string;
    image_ids?: number[];
}


//Thong tin dia chi nhan hang
export class IShippingAddress {
    type?: number; //1: Địa chỉ liên lạc, 2: Các quan hệ, 3: Các công việc; 4: Nhận tại cửa hàng; 5: Nhận tại kho hàng, 6:Online  //bắt buộc
    address_infor?: {
        id?: number; // id loại địa ch
        name?: string;
        phone_number?: string;
        address?: string;
        province?: string;
        district?: string;
        ward?: string;
        province_gso_id?: string;
        district_gso_id?: string;
        ward_gso_id?: string;
    }
}

class IObjectExportInfo {
    id?: number;
    name?: string;
    type?: number;
    address?: string;
    phone_number?: string;
    ward?: {
        id?: number;
        name?: string;
        gso_id?: string;
    }
    district?: {
        id?: number;
        name?: string;
        gso_id?: string;
    }
    province?: {
        id?: number;
        name?: string;
        gso_id?: string;
    }
}

class IShippingFeeOrderDetailV3 {
    order_id?: number;
    ship_vendor_id?: number;
    ship_vendor_image_id?: number;
    total_fee?: number;
    buyer_fee?: number;
    seller_fee?: number;
    ship_vendor_rule?: IShipVendorRule; //chính sách vận chuyển
}

class IShipVendorRule {
    id?: number; //id chinh sach van chuyen
    policy_name?: string;
    delivery_area?: {
        country_name?: string;
        country_code?: number;
        province_name?: string;
        province_gso_id?: string;
    }[];
    outbound_warehouse?: IWarehouseOutbound[];
    specifications_and_weight?: number[];
    mass?: {
        mass_unit?: number;
        mass_from?: number;
        mass_to?: number;
        mass_any?: number;
    };
    size?: {
        size_unit?: number;
        size_from?: ISize;
        size_to?: ISize;
        size_any?: number;
    };
    shipping_price_policy?: {
        currency_unit?: string; // VND/USD
        transportation_costs_unit?: any;
        transportation_costs_price?: number;
    };
    is_active?: number;
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string;
    lastest_update_by_id?: number;
    lastest_update_by_name?: string;
    lastest_update_at?: string;
    deleted_by_id?: number;
    deleted_by_name?: string;
    deleted_at?: string;
    shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE; //Phí ship ai trả (SELLER: Nguyên bên bán trả, BUYER: Nguyên bên mua trả, BOTH: Chia đều)
    shipping_fee_info?: {
        shipping_fee_for_buyer?: number; //phi giao hang nguoi mua tra
        shipping_fee_for_seller?: number; // phi giao hang nguoi ban tra
        shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE; //SELLER: , SHIP_VENDOR:
        shipping_fee_in_separate?: boolean //?
    }
}

class IWarehouseOutbound {
    type?: number;
    id?: number;
    name?: string;
    address?: string;
    province_name?: string;
    province_gso_id?: number;
    district_name?: string;
    district_gso_id?: number;
    ward_name?: string;
    ward_gso_id?: number;
}

class ISize {
    height?: number;
    length?: number;
    width?: number;
}

//Thong tin doi tac van chuyen
class IShippingVendor {
    id?: number;
    code?: string;
    name?: string;
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string;
    lastest_update_by_id?: number;
    lastest_update_by_name?: string;
    lastest_update_at?: string;
    deleted_by_id?: number;
    deleted_by_name?: string;
    deleted_at?: string;
    owner_name?: string;
    business_code?: string;
    contact_name?: string;
    email?: string;
    phone_number?: string;
    address?: string;
    images_ids?: number[];
    is_active?: number;
    is_integrated?: number;
    tax_code?: string;
    url_api?: string;
}


class IBuyerInfo {
    name?: string;
    type?: number;
    email?: string;
    phone_number?: string;
    address?: string;
    province_gso_id?: string;
    district_gso_id?: string;
    ward_gso_id?: string;

}

class IBuyerForInfo extends IBuyerInfo {
    address_info?: {
        id?: number;
        name?: string;
        type?: number;
        email?: string;
        phone_number?: string;
        address?: string;
        province_gso_id?: string;
        district_gso_id?: string;
        ward_gso_id?: string;
        province?: string;
        district?: string;
        ward?: string;
    }

}

export interface IApproverOrder {
    id?: number;
    fullname?: string;
    username?: string;
    avatar_image_id?: number;
    is_notificated?: 1 | 0;
}

export interface IApprovedInfo {
    approved_at?: string;
    approved_by_id?: number;
    approved_avatar?: string;
    approved_by_name?: string;
    approved_username?: string;
}

export enum SaleOrderApproveScreenStatus {
    WAIT_APPROVAL = 0,
    APPROVED = 1,
    CANCELED = 3,
    REJECTED = 2

}

export enum SALE_APPROVAL_STATE_V3 {
    SALE_APPROVAL_STATE_ALL = 0,
    SALE_APPOVAL_STATE_WAIT_APPROVAL = 2,// Chờ duyệt
    SALE_APPOVAL_STATE_CANCELED = 3, // Đã huỷ
    SALE_APPOVAL_STATE_APPROVED = 4, // Đã duyệt
    SALE_APPOVAL_STATE_REJECTED = 5, // Đã bị từ chối
}

export enum VIEW_ORDER_TYPE {
    SALE_ORDER = 'SALE_ORDER',
    APPROVE_ORDER = 'APPROVE_ORDER',
    PROCESSING_ORDER = 'PROCESSING_ORDER',
    WAREHOUSE_ORDER = 'WAREHOUSE_ORDER'
}

export interface IVatInfor {
    id?: number;
    order_id?: number;
    tax_sold_id?: number;
    amount?: string;
    detail?: IProductVat[];
    tax_sold?: ITaxSold;
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string;
    lastest_update_by_id?: number;
    lastest_update_by_name?: string;
    lastest_update_at?: string;
}

interface IProductVat {
    product_id?: number;
    product_name?: string;
    sku?: string;
    quantity?: {
        qty_ordered?: number;
        counting_unit_id?: number;
        counting_unit_name?: string;
        price?: number;
        real_price?: number;
    }[];
    taxes?: ITax[];

}

interface ITax {
    id?: number;
    name?: string;
    rate?: number;
}

interface ITaxSold {
    id?: number;
    company_name?: string;
    code?: string;
    address?: string;
    ward?: string;
    ward_gso_id?: string;
    district?: string;
    district_gso_id?: string;
    province?: string;
    province_gso_id?: string;
    status?: number;
}

export enum IVatStatus {
    DRAFT = 0, //nháp
    EXPORTED = 1, //đã xuất
    CANCELLED = 2, // huỷ
    NEW = 4, //mới, chưa xuất
}

export enum STATUS_TASK_PROCESSING_ORDER {
    DONE = 'done',
    NEW = 'new',
    INPROGRESS = 'inprogress',
    DISABLE = 'disable'
}

export enum TASK_INFOR_PROCESSING_TYPE {
    WAREHOSUE_ACTION = 'warehouse_action',
    PAYMENT_ACTION = 'warehouse_action',
    SHIPPING_ACTION = 'warehouse_action',
}

export interface ITASK_INFO {
    type: TASK_INFOR_PROCESSING_TYPE;
    action: number;
    status: STATUS_TASK_PROCESSING_ORDER;
}

export enum OBJECT_EXPORT_TYPE {
    SALE_POINT = 1,
    WAREHOUSE_EXPORT = 2
}

// Enum for WarehouseTaskAction
export enum WarehouseTaskAction {
    CHECK = 1,              // t("check")
    PACKING = 2,            // t("packing")
    EXPORT = 3,             // t("export")
    NOTES_PACKAGES = 4,     // t("notes_packages")
    RECEIVER_WAREHOUSE = 5  // t("receiver_warehouse")
  }
  
  // Enum for PaymentTaskAction
  export enum PaymentTaskAction {
    CHECK_COD_WITH_DVVC = 1,    // t("check_COD_with_DVVC")
    REQUEST_A_VAT_INVOICE = 2,  // t("request_a_vat_invoice")
    CHECK_ACCOUNT = 3           // t("check_account")
}
  
  // Enum for ShippingTaskAction
  export enum ShippingTaskAction {
    // lấy từ backednd
    HAND_OVER = 1,          // t("hand_over")
    CHECK_SHIPPING = 2,     // t("check_shipping")
    CHECK_RETURN = 3,        // t("check_return")

    // hhành động này hiện tại trên design chưa có, frontend tự định nghĩa
    SHIPPING_SELLECT = 4,           // t("check_account")
    SHIPPING_STATUS = 5           // t("check_account")
  }
  