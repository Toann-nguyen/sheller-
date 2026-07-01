import { InCommingPlanModel, ListAccountModel, PaymentMethodModel } from "../../../models";
import { AccountingCategoryInfo } from "./accounting-category.param";

export interface IBill extends InCommingPlanModel {
    accounts_receipt?: string
    description_detail?: { descriptions: string; amount: number; }[]
    descriptions?: string
    payer_information: {
        user_id?: number,
        user_name?: string,
        collecter_id?: number,
        collecter_name?: string
    }
    payment_at?: string
    payment_duedate?: string
    sales_receipt?: string
    sales_receipt_at?: string
    id: number;
    order_id: number;
    code: string;
    amount: any;
    currency_code: string;
    payment_method?: PaymentMethodModel
    barcode_url: string;
    status: number;
    title: string;
    detail: {
        title: string;
        amount: number;
    }[],
    reason: any;
    status_title: string;
    confirmation_status: number;
    confirmation_status_title: string;
    created_by: {
        id: number;
        shortcut_role: string;
        entity_type_id: number;
        text: string;
    },
    created_at: string;
    payment_date: string; // ngày dự kiến thu được tiền
    payment_date_by_acc?: string, //  Ngày kế toán xác nhận đã nhận được số tiền
    payment_date_by_sale?: string, // Ngày sale báo đã thu
    real_amount: number; // Số tiền sale báo đã thu
    real_amount_by_acc?: string; // Số tiền kế toán ghi nhận thu được
    real_payment_date?: string; // Ngày thực nhận (tiền về tài khoản)
    order: IOrderBill;
    money_account: ListAccountModel
    isSelect?: boolean;
    category?: any;

}

export enum RECIEPT_BILL_COLLECTION_PURPOSE {
    ORDER = 1,
    CONTACT = 2,
    OTHER = 3
}

export class IncomeSheetDetail extends AccountingCategoryInfo {
    amount?: string
    payment_at?: string
    content?: string
    income_expenses_category_id?: number
}
export interface IOrderBill {
    id: number;
    code: string;
    value_total: number;
    grand_total: number;
    discount_amount: number;
    buyer_name: string;
    buyer_phone_number: string;
    currency_code: string;
    buyer_address: string;
    sales_order_items: SaleOrderItem[]

}

export interface SaleOrderItem {
    id: number;
    sku: string;
    name: string;
    price: number;
    real_price: number;
    qty_ordered: number;
    created_by_id: number;
    created_by_entity_type_id: number;
    created_by_name: string;
    created_at: string;
    lastest_update_by_id: number;
    lastest_update_by_entity_type_id: number;
    lastest_update_by_name: string;
    lastest_update_at: string;
    deleted_by_id: number;
    deleted_by_entity_type_id: number;
    deleted_by_name: string
    deleted_at: string
    order_id: number;
    counting_unit_id: number;
    taxes: any[],
    tax_amount: number;
    coupons: string;
    coupon_amount: number;
    discount: number;
}