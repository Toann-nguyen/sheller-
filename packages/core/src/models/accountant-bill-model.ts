import { IOrder } from "../based/servers"
import { ContractsModel } from "./contracts-model"
import { ListAccountModel } from "./list-account-model"
import { PaymentMethodModel } from "./payment-method-model"
import { REFFERENCE_RECEIPT_TYPE } from "./receipt-bill-model"

export class AccountantBillModel {

}

export class InCommingPlanModel {
    collected_amount?: string
    finish_day?: string
    pivot?: {
        order_id: number,
        income_plan_id: number
    }

    expected_date?: string
    expected_amount?: string
    actual_amount?: string
    payer_id?: string
    payer_name?: string
    payment_method_id?: string | number
    money_account_id?: string | number
    descriptions?: string
    accounts_receipt?: string
    income_type?: REFFERENCE_RECEIPT_TYPE
    confirm_mesage?: string
    confirm_reason?: string
    payer_address?: string
    province?: string
    province_gso_id?: string
    district?: string
    district_gso_id?: string
    ward?: string
    ward_gso_id?: string

    payer_information?: {
        user_id?: number,
        user_name?: string,
        collecter_id?: number,
        collecter_name?: string
    }
    description_detail?: {
        descriptions: string,
        amount: number
    }[]
    payment_at?: string
    payment_duedate?: string
    sales_receipt?: string
    sales_receipt_at?: string
    id?: number;
    order_id?: number;
    contract_id?: number;
    contract?: ContractsModel;
    code?: string;
    contract_number?: string
    amount?: any;
    payment_method?: PaymentMethodModel
    payment_method_verify?: PaymentMethodModel
    money_account_verify?: ListAccountModel
    status?: BillType;
    title?: string;
    reason?: any;
    status_title?: string;
    confirmation_status?: number;
    confirmation_status_title?: string;
    created_by?: {
        id: number;
        shortcut_role: string;
        entity_type_id: number;
        text: string;
    };
    created_at?: string;
    order?: IOrder;
    income_sheet_tmp?: InCommingPlanModel
    json_detail?: {
        order_id: number
        contract_id: number
        amount?: string
        category?: {
            content: string
            amount: string
            income_expenses_category_id: number
        }[]
    }[];
    money_account?: ListAccountModel
    category?: any;
    isCheck?: boolean;
    payer_phone_number?: string;
    created_by_name?: string;
    incomeVerificationHistories: IncomeVerificactionHistoryModel[] = []
}


export class IncomeVerificactionHistoryModel {
    id?: number;
    income_tmp_id?: number;
    user_request_id?: number;
    user_request_name?: string;
    request_at?: string;
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string;
    lastest_update_by_id?: number;
    lastest_update_by_name?: string;
    lastest_update_at?: string;
    deleted_by_id?: number;
    deleted_by_name?: string;
    deleted_at?: string;
}


export enum POPUP_CREATE_SCREEN_TYPE {
    PLANNING_BILL = 1,
    TEMP_BILL = 2
}

export enum AccountantScreentType {
    ALL = 0,
    DEADLINE_OVERDUE = 1,
    RECONCILIATION = 2,
    RECONFIRM = 3,
    DONE = 4,
    FAIL = 5,
    REJECT = 6,
    ALL_BILL = 7,
}

export enum BILL_RECONCIALIATION_FAIL_REASON {
    // 1: Không đúng số tiền 
    // 2: Không đúng số tài khoản 
    // 3: Không nhận được khoản tiền nào cho thanh toán này 
    // 4: Không có đủ thông tin để đối soát 
    // 5: Khác
    NOT_CORRECT_AMOUNT = 1,
    NOT_CORRECT_ACCOUNT = 2,
    NOT_RECEIVED_ANY_MONEY = 3,
    NOT_ENOUGH_INFO = 4,
    OTHER = 5,
}

export enum BillType {
    NOT_YET_DONE = 1,
    OVERDUE = 2,
    RECONCILIATION = 3,
    RECONFIRM = 4,
    DONE = 5,
    FAIL = 6,
    CANCEL = 7,
}

export enum INCOME_PLANNING_PERIODIC {
    PERIODIC = 1,
    NOT_PERIODIC = 0,
}

export enum BillPaydateType {
    ON_TIME = 1,
    OVERDUE = 2,
}

export enum PAYER_SUBJECT_TYPE {
    CONTACT = 1,
    CUSTOMER = 2,
}

export enum RECONFIRM_SOLUTION {
    UPDATE = 1,
    CHANGE_ACCOUNT = 2,
    REJECT = 3,
}

export enum AccountantBillConfirmType {
    PAY_FULL_CORRECT = 1,
    RECONFIRM = 2,
    REJECT = 3,
} 
