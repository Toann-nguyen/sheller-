import { makeObservable, observable } from "mobx";
import { BanksModel } from "./banks-model";
import { SpendingPlanModel } from "./expenditure-bill-model";
import { MoneyAccountModel } from "./money-account-model";

export class TransferWithdrawalMoneyModel {
    @observable id?: number;
    @observable code?: string;
    @observable expense_sheet_id?: number;
    @observable expense_sheet?: ExpenseSheetModel;
    @observable status: TRANSFER_WITHDRAWAL_MONEY_STATUS = TRANSFER_WITHDRAWAL_MONEY_STATUS.TRANSFERRED;
    @observable type: TRANSFER_WITHDRAWAL_MONEY_TYPE = TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL;
    @observable amount: string = "0";
    @observable fee: string = "0"; //Phí chuyển
    @observable content?: string;
    @observable source_account?: AccountTransferMoneyModel;
    @observable destination_account?: AccountTransferMoneyModel;
    @observable receiver_information?: ReceiverInformationTransferMoneyModel
    @observable created_at?: string;
    @observable created_by_id?: number;
    @observable created_by_name?: string;
    @observable source_account_balance_after?: string;

    @observable transfer_type?: FORM_TYPE_TRANSFER_MONEY = FORM_TYPE_TRANSFER_MONEY.CASH;
    @observable source_account_holder?: string = '';

    constructor() {
        makeObservable(this);
    }
}

class ExpenseSheetModel {
    @observable id?: number;
    @observable code?: string;
    @observable receiver_id?: number;
    @observable receiver_name?: string;
    @observable receiver_type?: 2;
    @observable province?: string;
    @observable district?: string;
    @observable ward?: string;
    @observable tax_code?: string;
    constructor() {
        makeObservable(this);
    }
}

export class ReceiverInformationTransferMoneyModel {
    @observable type?: TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE; //1: Cá nhân, 2: Doanh nghiệp
    @observable name?: string;
    @observable phone_number?: string;
    @observable tax_code?: string;
    @observable province?: string;
    @observable province_gso_id?: string;
    @observable district?: string;
    @observable district_gso_id?: string;
    @observable ward?: string;
    @observable ward_gso_id?: string;
    @observable address?: string;

    constructor() {
        makeObservable(this);
    }
}

export class CreateTransferWithdrawalMoneyModel {
    @observable id?: number;
    @observable code?: string;
    @observable status: TRANSFER_WITHDRAWAL_MONEY_STATUS = TRANSFER_WITHDRAWAL_MONEY_STATUS.TRANSFERRED;
    @observable expense_sheet_id?: number;
    @observable expense_sheet?: ExpenseSheetModel;
    @observable type?: TRANSFER_WITHDRAWAL_MONEY_TYPE = TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL;
    @observable amount?: string = "0";
    @observable fee?: string = "0"; //Phí chuyển
    @observable content?: string = '';
    @observable source_account?: AccountTransferMoneyModel;
    @observable destination_account?: AccountTransferMoneyModel;
    @observable source_account_reference?: MoneyAccountModel;
    @observable destination_account_reference?: MoneyAccountModel;
    @observable transfer_type?: FORM_TYPE_TRANSFER_MONEY = FORM_TYPE_TRANSFER_MONEY.CASH;
    @observable source_account_holder?: string = '';

    @observable source_account_balance_after?: string;
    @observable receiver_information?: ReceiverInformationTransferMoneyModel = new ReceiverInformationTransferMoneyModel();
    @observable bank?: BanksModel
    @observable owner?: string;
    @observable account_number?: string;
    @observable expanse_sheets?: SpendingPlanModel;
    @observable created_at?: string;
    @observable created_by_id?: number;
    @observable created_by_name?: string;
    @observable err_amount?: string;
    @observable err_fee?: string;
    @observable err_content?: string;
    @observable err_source_account?: string;
    @observable err_expense_sheet?: string;
    @observable err_reason_for_transfer?: string;
    @observable err_owner?: string;
    @observable err_bank?: string;
    @observable err_account_number?: string;
    @observable err_receiver_name?: string;
    @observable err_receiver_phone_number?: string;
    @observable err_receiver_tax_code?: string;
    @observable err_receiver_address2?: string;
    @observable err_receiver_address?: string;
    @observable err_source_account_holder?: string;

    constructor() {
        makeObservable(this);
    }
}

export class AccountTransferMoneyModel {
    @observable id?: number; // system money account id
    @observable number?: string;
    @observable owner?: string;
    @observable bank_name?: string;
    @observable bank_bin?: string;
    @observable bank_logo?: string;
    @observable source_account_balance_after?: string;
    @observable account_type_id?: number;
    @observable account_type_name?: string;
    @observable vietqr_bank_id?: number // bank id get form vietqr bank api

    constructor() {
        makeObservable(this);
    }
}


export enum TRANSFER_WITHDRAWAL_MONEY_STATUS {
    NOT_TRANSFER = 1, //Chưa chuyển tiền
    TRANSFERRED = 2, //Đã chuyển
    CANCEL = 3, //Hủy bỏ
}

export enum TRANSFER_WITHDRAWAL_MONEY_TYPE {
    BILL = 1, //Phiếu chi
    INTERNAL_ACCOUNT = 2, //Tài khoản nội bộ
    OTHER = 3, //Khác
}

export enum TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE {
    PERSONAL = 1, //Cá nhân
    COMPANY = 2, //Doanh nghiệp
}

export enum TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE {
    MONEY_TRANSFER_HISTORY = 1, //Lịch sử chuyển tiền
    EXPENSE_BILL = 2, //Phiếu chi
}

export enum EXPENSE_BILL_STATUS {
    WAIT_TRANSFER_MONEY = 1, //Chờ chuyển tiền
    DONE = 2, //Đã chuyển
}

export enum FORM_TYPE_TRANSFER_MONEY {
    CASH = 1, //Tiền mặt
    BANK = 2, //Chuyển khoản
}