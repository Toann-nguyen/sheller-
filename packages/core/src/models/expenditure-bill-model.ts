import { IOrder } from "../based/servers";
import { ContractsModel } from "./contracts-model";
import { ListAccountModel } from "./list-account-model";
import { PaymentMethodModel } from "./payment-method-model";
import { AccountTransferMoneyModel } from "./transfer-withdrawal-money-model";

export class ExpenditureBillModel {
    id?: number;
    code?: string;
    amount?: any;
    currency_code?: string;
    payment_method_id?: number;
    money_account_id?: number;
    status?: ExpenditureType;
    reason?: string;
    descriptions?: string;
    accounts_receipt?: string;
    payment_at?: string;
    income_expenses_categories?: null;
    receiver_name?: string;
    receiver_information?: {
        user_id: number;
        user_name: string;
        receiver_name?: string;
        receiver_id?: number;
        receiver_phone_number?: number
    };
    bank_account_name?: string
    bank_account_number?: string
    bank_id?: number // vietqr bank id
    bank_info?: AccountTransferMoneyModel
    expense_type?: REFFERENCE_EXPENDITURE_TYPE;
    receiver_type?: BENEFICIARY_TYPE;
    json_detail?: JSONDetail[];
    receiver_address?: string;
    province_gso_id?: string;
    province?: string;
    district_gso_id?: string;
    district?: string;
    ward_gso_id?: string;
    ward?: string;
    order_id?: number;
    contract_id?: number;
    order?: IOrder;
    contract?: ContractsModel;
    money_account?: ListAccountModel;
    payment_method?: PaymentMethodModel;
    money_transfer?: { id: number }
}

export class SpendingPlanModel {
    expected_date?: string;
    expected_amount?: string;
    collected_amount?: string;
    receiver_id?: number;
    is_allocation?: number;
    created_at?: string;
    money_account_select?: ListAccountModel
    status?: ExpenditureType;
    finish_day?: string;
    id?: number;
    code?: string;
    amount?: any;
    currency_code?: string;
    payment_method_id?: number;
    money_account_id?: number;
    reason?: string;
    descriptions?: string;
    accounts_receipt?: string;
    payment_at?: string;
    income_expenses_categories?: null;
    receiver_name?: string;
    receiver_information?: {
        user_id: number;
        user_name: string;
        receiver_name?: string;
        receiver_id?: number;
        receiver_phone_number?: number
    };
    bank_account_name?: string
    bank_account_number?: string
    bank_id?: number // vietqr bank id
    bank_info?: AccountTransferMoneyModel
    expense_type?: REFFERENCE_EXPENDITURE_TYPE;
    receiver_type?: BENEFICIARY_TYPE;
    json_detail?: JSONDetail | JSONDetail[] | any;
    receiver_address?: string;
    province_gso_id?: string;
    province?: string;
    district_gso_id?: string;
    district?: string;
    ward_gso_id?: string;
    ward?: string;
    order_id?: number;
    contract_id?: number;
    order?: IOrder;
    contract?: ContractsModel;
    money_account?: ListAccountModel; 
    payment_method?: PaymentMethodModel;
    money_transfer?: { id: number }
    constructor() {
    }
}

export interface JSONDetail {
    order_id: number;
    amount: number;
    contract_id: number;
    category: JsonCategoryInBill[];
}

export interface JsonCategoryInBill {
    content: string;
    amount: number;
    income_expenses_category_id: number;
}

export enum POPUP_CREATE_EXPENDITURE_TYPE {
    PLANNING_BILL = 1,
    TEMP_BILL = 2
}

export enum EXPENSE_BILL_PAY_PURPOSE {
    ORDER = 1,
    CONTACT = 2,
    OTHER = 3
}

export enum ExpenditureScreenType {
    ALL = 0,
    DEADLINE_OVERDUE = 1,
    DONE = 2,
    REJECT = 3,
    ALL_BILL = 4,
}


export enum ExpenditureType {
    UNPAY = 1,
    DONE = 2,
    CANCEL = 3,
    OVERDUE = 4,

    EXPENSE_SHEET_WATTING_HANDLE = 1, //1 chờ chuyển tiền
    EXPENSE_SHEET_COMPLETE = 2, // hoàn thành phiếu chi

}

export enum ExpendSheetType {

}

export enum SPENDING_PLANNING_PERIODIC {
    PERIODIC = 1,
    NOT_PERIODIC = 0,
}

export enum BENEFICIARY_TYPE {
    // / 1: Nhân viên, 2 contact, 3 khách hàng, 4 doanh nghiệp, 5 khác
    USER = 1,
    CONTACT = 2,
    CUSTOMER = 3,
    BUSINESS = 4,
    OTHER = 5,
    VENDOR = 6,
}

export enum BENEFICIARY_GROUP_TYPE {
    // 1: cá nhận, 2 tổ chức
    INDIVIDUAL = 1,
    ORGANIZATION = 2
}


export enum REFFERENCE_EXPENDITURE_TYPE {
    ORDER = 1,
    CONTRACT = 2,
    OTHER = 3,
    INTERNAL = 4,
}

export enum PlanningExpenseBillActionType {
    EXPENSE = 1,
    DOWNLOAD = 2,
    PRINT = 3,
    CANCEL = 4,
    UPDATE = 5,
    WITHDRAW = 6,
}
