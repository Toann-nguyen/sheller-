import { makeAutoObservable, observable } from "mobx";
import { BANK_ACCOUNT_TYPE, BankAccountModel } from "./bank-account-model";
import { BanksModel } from "./banks-model";
import { ExpenditureBillModel, SpendingPlanModel } from "./expenditure-bill-model";
import { IRole } from "./user-model";

export class PaymentOrderModel {
    id?: number;
    code?: string;
    status?: PAYMENT_ORDER_APPROVE_STATUS;
    content?: string;
    department?: string;
    amount?: string;
    requested_by_id?: number;
    requested_by_name?: string;
    type?: PaymentMethodInPaymenOrderType;
    expense_sheet_id?: number;
    expense_plan_id?: number;
    receiver_id?: number;
    receiver_type?: PAYMENT_ORDER_RECEIVER_TYPE;
    receiver_info?: ReceiverInfo;
    receiver_bank_account?: PaymentOrderBankAccountData;
    approvals?: ApprovalPaymentOrder[];
    approvable?: boolean;
    expense_sheet?: ExpenditureBillModel; // If you have a more specific type for expense_sheet, replace `any`
    expense_plan?: SpendingPlanModel;
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string; // Consider using Date if you want to work with dates as Date objects
}

export interface PaymentOrderBankAccountData {
    id: number;
    number: string;
    owner: string;
    bank_name: string;
    bank_bin: string;
    bank_logo: string;
    account_type_id: number;
    account_type_name: string;
}

interface ReceiverInfo {
    id: number;
    name: string;
    ward: string;
    address: string;
    district: string;
    province: string;
    ward_gso_id: string;
    phone_number: string;
    district_gso_id: string;
    province_gso_id: string;
}

export class PaymentOrderReceiverBankAccount extends BankAccountModel {
    account_type_id?: number;
    account_type_name?: string;
    constructor() {
        super();
    }
}

export class DataBankAccountCreateState {
    @observable bank_id?: number;
    @observable bank_name?: string;
    @observable bank_code?: string;
    @observable bank_bin?: string;
    @observable bank_short_name?: string;
    @observable bank_logo?: string;
    @observable bank_transfer_supported?: number;
    @observable bank_lookup_supported?: number;
    @observable account_number?: string;
    @observable account_name?: string;
    @observable account_type?: BANK_ACCOUNT_TYPE = BANK_ACCOUNT_TYPE.PERSONAL;
    @observable note?: string;
    @observable is_default?: boolean;
    @observable object_type?: number;
    @observable object_id?: number;
    @observable banks?: BanksModel;
    @observable is_active?: number = 1; // 1    : Active, 0    : Inactive
    constructor() {
        makeAutoObservable(this)
    }
}

export interface ApprovalPaymentOrder {
    id: number;
    fullname: string;
    phone_number: string;
    approval_status: APPROVE_PAYMENT_ORDER_TYPE;
    roles?: IRole[]
    email?: string;
}

export enum PaymentMethodInPaymenOrderType {
    TYPE_CASH = 1,
    TYPE_BANK_TRANSFER = 2,

}

export enum APPROVE_PAYMENT_ORDER_TYPE {
    REJECT = 3,
    WAITING = 1,
    APPROVE = 2
}

export enum ISFILTER_DEFAULT_PAYMENT_ORDER {
    EXIST = 1,
    NONE = 2
}

export enum PAYMENT_ORDER_RECEIVER_TYPE {
    RECEIVER_TYPE_USER = 1, // Người thụ hưởng là Nhân viên
    RECEIVER_TYPE_VENDOR = 2, // Người thụ hưởng là Nhà cung cấp
    RECEIVER_TYPE_LEAD = 3, // Người thụ hưởng là Contact
    RECEIVER_TYPE_CUSTOMER = 4, // Người thụ hưởng là Khách hàng
}


export enum PAYMENT_ORDER_APPROVE_STATUS {
    ALL = 0,
    NEW = 1,  // Lập phiếu
    WATTING_APPROVE = 2,  // Đang phê duyệt
    APPROVED = 3,  // Đồng ý
    REJECT = 4,  // Từ chối
    EXPENSE = 5,  // Chi tiền
    PAID = 6,  // Hoàn thành
    CANCEL = 7 // Hủy bỏ
}
