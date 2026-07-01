import { makeObservable, observable } from "mobx";
import { Moment } from "moment";
import { IBill } from "../based/servers";
import { InventoryImportDocumentModel } from "./import-warehouse-model";
import { IUser } from "./user-model";


export class AdvanceRefundMoneyModel {
    id?: number;
    code?: string;
    status?: ADVANCE_REFUND_MONEY_STATUS;
    content?: string;
    amount?: string
    requested_by_id?: number;
    requested_by_name?: string;
    advances_date?: string;
    return_advances_due_date?: string;
    return_advances_status?: ADVANCE_REFUND_MONEY_RETURN_STATUS;
    return_advances_date?: string;
    type?: ADVANCE_REFUND_MONEY_TYPE;
    expense_sheet_id?: number;
    receiver_id?: number;
    department?: string;
    receiver_type?: ADVANCE_REFUND_MONEY_RECEIVER_TYPE;
    receiver_info?: ReceiverInformationAdvanceMoneyModel;
    receiver_bank_account?: AccountAdvanceMoneyModel;
    details?: DetailsAdvanceMoneyModel[];
    approvals?: ApprovalsAdvanceMoneyModel[];
    approvable?: boolean;
    expense_sheet?: IBill;
    created_by_id?: number;
    created_by_name?: string;
    created_at?: string;
    @observable income_sheet_id?: number;

}

export class CreateAdvanceRefundMoneyModel {
    @observable id?: number;
    @observable code?: string;
    @observable type?: ADVANCE_REFUND_MONEY_TYPE = ADVANCE_REFUND_MONEY_TYPE.CASH;
    @observable status?: ADVANCE_REFUND_MONEY_STATUS = ADVANCE_REFUND_MONEY_STATUS.STATUS_NEW;
    @observable amount?: string;
    @observable requested_by_id?: number;
    @observable requested_by_name?: string;
    @observable content?: string;
    @observable advances_date?: Moment = undefined;;
    @observable return_advances_due_date?: Moment = undefined;;
    @observable receiver_type?: ADVANCE_REFUND_MONEY_RECEIVER_TYPE = ADVANCE_REFUND_MONEY_RECEIVER_TYPE.STAFF;
    @observable receiver_bank_account?: AccountAdvanceMoneyModel = new AccountAdvanceMoneyModel();
    @observable receiver_info?: ReceiverInformationAdvanceMoneyModel;
    @observable approvals?: ApprovalsAdvanceMoneyModel[] = [];
    @observable details?: DetailsAdvanceMoneyModel[] = [];
    @observable approvable?: INDIVIDUAL_APPROVAL_STATUS;
    //
    @observable created_by_id?: number;
    @observable created_by_name?: string;
    @observable created_at?: string;
    @observable department?: string = "Kế toán" //phòng ban

    //
    @observable request_by_user?: IUser;
    @observable item_detail?: DetailsAdvanceMoneyModel = new DetailsAdvanceMoneyModel();

    //validation
    @observable err_request_by_user?: string;
    @observable err_advance_date?: string;
    @observable err_return_date?: string;
    @observable err_receiver_user?: string;
    @observable err_approval_user?: string;
    @observable err_amount?: string;

    @observable expense_sheet_id?: number;
    @observable file_documents?: File[] = [];
    @observable confirm_documents?: boolean = false;
    @observable edit_document?: InventoryImportDocumentModel = undefined;
    @observable documents_selected?: InventoryImportDocumentModel[] = [];
    @observable documents?: InventoryImportDocumentModel = undefined;
    @observable attachments: InventoryImportDocumentModel[] = [];
    @observable expense_sheet?: {
        id: number;
        code: string;
        money_transfer: {
            id: number;
        };
    }
    @observable income_sheet_id?: number;

    @observable income_sheet_advance: InformationInComeSheetAdvanceModel = new InformationInComeSheetAdvanceModel();

    constructor() {
        makeObservable(this);
    }

}

export class InformationInComeSheetAdvanceModel {
    @observable payer_name?: string;
    @observable payer_address?: string;
    @observable province?: string;
    @observable province_gso_id?: string;
    @observable district?: string;
    @observable district_gso_id?: string;
    @observable ward?: string;
    @observable ward_gso_id?: string;

    @observable amount?: string;
    @observable payment_method_id?: number;
    @observable money_account_id?: number;
    @observable payment_method?: AccountAdvanceMoneyModel
    @observable err_payer_name?: string;
    @observable err_payer_address?: string;
    @observable err_province?: string;
    @observable err_payment_method?: string;
    constructor() {
        makeObservable(this);
    }
}
export class ReceiverInformationAdvanceMoneyModel {
    @observable id?: number;
    @observable name?: string;
    @observable phone_number?: string;
    @observable province?: string;
    @observable province_gso_id?: string;
    @observable district?: string;
    @observable district_gso_id?: string;
    @observable ward?: string;
    @observable ward_gso_id?: string;
    @observable address?: string

    constructor() {
        makeObservable(this);
    }
}

export class AccountAdvanceMoneyModel {
    @observable id?: number;
    @observable number?: string;
    @observable owner?: string;
    @observable bank_name?: string;
    @observable bank_bin?: string;
    @observable bank_logo?: string;
    @observable account_type_id?: number;
    @observable account_type_name?: string;

    constructor() {
        makeObservable(this);
    }
}

export class ApprovalsAdvanceMoneyModel {
    @observable id?: number;
    @observable fullname?: string;
    @observable phone_number?: string;
    @observable approval_status?: INDIVIDUAL_APPROVAL_STATUS;

    @observable avatar_image_id?: number;
    @observable avatar?: string;
    @observable position?: string;
    email?: string;
    roles?: any;
    constructor() {
        makeObservable(this);
    }
}

export class DetailsAdvanceMoneyModel {
    @observable content?: string;
    @observable qty?: string = "0"
    @observable price?: string = "0"
    @observable amount?: string = "0"
    @observable note?: string;

    @observable err_content?: boolean;
    @observable err_qty?: boolean;
    @observable err_price?: boolean;
    @observable err_amount?: boolean;
    constructor() {
        makeObservable(this);
    }
}

export enum ADVANCE_REFUND_MONEY_STATUS {
    STATUS_OVERDUE = 0, // Quá hạn
    STATUS_NEW = 1, // Lập phiếu
    STATUS_APPROVAL = 2, // Đang phê duyệt
    STATUS_APPROVAL_APPROVED = 3, // Đồng ý
    STATUS_APPROVAL_REJECTED = 4, // Từ chối
    STATUS_EXPENSE = 5, // Chi tiền
    STATUS_FINISHED = 6, // Hoàn thành
    STATUS_CANCELED = 7, // Huỷ
    STATUS_ALL = 8, // Tất cả
    STATUS_REIMEBURSEMENT = 9, // Đã hoàn tiền
}

export enum ADVANCE_REFUND_MONEY_TYPE {
    CASH = 1, // Tiền mặt
    BANK_TRANSFER = 2, // Chuyển khoản
}

export enum ADVANCE_REFUND_MONEY_RECEIVER_TYPE {
    STAFF = 1, // Nhân viên
    VENDOR = 2, // Nhà cung cấp
}

export enum ADVANCE_REFUND_MONEY_RETURN_STATUS {
    NEW = 1, // Chưa thu
    OVERDUE = 2, // Quá hạn
    DONE = 3, // Đã thu
}

export enum STATUS_FILTER_ADVANCE_REFUND_MONEY {
    TYPE = 'type',
    RECEIVER_TYPE = 'receiver_type',
    RETURN_ADVANCES_STATUS = 'return_advances_status',
    STATUS = 'status'
}

export enum INDIVIDUAL_APPROVAL_STATUS {
    INDIVIDUAL_APPROVAL_STATUS_NEW = 1, // Chưa phê duyệt
    INDIVIDUAL_APPROVAL_STATUS_OK = 2, // Đồng ý
    INDIVIDUAL_APPROVAL_STATUS_REJECTED = 3, // Từ chối

}

