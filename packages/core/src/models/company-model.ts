import { makeObservable, observable } from "mobx";
import { Moment } from "moment";
import { BanksModel } from "./banks-model";
export class CompanyModel {
    @observable id?: number = undefined
    @observable image_ids?: number[]
    // @observable type?: number = 2 // 2: company, 1: personal
    // @observable lead_id?: number = undefined
    @observable name?: string = undefined
    @observable tax_code?: string = undefined
    @observable email?: string = undefined
    @observable phone_number?: string = undefined
    @observable business_description?: string = undefined
    @observable province?: string = undefined
    @observable province_gso_id?: number = undefined
    @observable district?: string = undefined
    @observable district_gso_id?: number = undefined
    @observable ward?: string = undefined
    @observable ward_gso_id?: number = undefined
    @observable address?: string = undefined
    @observable position?: string = undefined
    @observable is_active?: COMPANIES_STATUS
    @observable is_active_title?: string = undefined
    @observable url?: string = undefined
    @observable fax?: string = undefined
    @observable global_name?: string = undefined
    @observable short_name?: string = undefined
    @observable representative?: string = undefined;
    @observable operating_day?: Moment = undefined;
    @observable start_date?: Moment = undefined;
    @observable user_care: UserCare[] = [];
    @observable contact_point: CompanyDetailContactPointModel[] = [];
    @observable summary?: CompanyDetailSumaryDetailModel = new CompanyDetailSumaryDetailModel();
    @observable industry?: CompanyDetailFieldOfActivityModel[] = [];

    @observable errorName?: string = undefined;
    @observable errorTaxCode?: string = undefined;
    @observable errorEmail?: string = undefined;
    @observable errorPhoneNumber?: string = undefined;
    @observable errorProvince?: string = undefined;
    constructor() {
        makeObservable(this)
    }
}

export class CompanyDetailOrderModel {
    @observable id?: number = undefined;
    @observable code?: string = undefined;
    @observable created_at?: Date = undefined;
    @observable status?: string = undefined;
    @observable status_label?: string = undefined;
    @observable value_total?: string = undefined;
    @observable created_by_name?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}

export class CompanyDetailContractModel {
    @observable id?: number = undefined;
    @observable contract_number?: string = undefined;
    @observable contract_type?: string = undefined;
    @observable created_at?: Date = undefined;;
    @observable created_by_name?: string = undefined;
    @observable start_date?: Date = undefined;
    @observable end_date?: Date = undefined;
    @observable signing_date?: Date = undefined;
    @observable contract_value?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}

export class CompanyDetailTransactionModel {
    @observable id?: number;
    @observable code?: string;
    @observable created_at?: string;  // or Date if you plan to convert it
    @observable description_detail?: {
        descriptions: string;
        amount: number;
        type: number;
    }[];
    @observable descriptions?: string;
    @observable status?: string = undefined;
    @observable status_label?: string | null;
    @observable payer_name?: string;
    @observable created_by_name?: string;

    constructor() {
        makeObservable(this)
    }
}

export class CompanyDetailFieldOfActivityModel {
    @observable ma_nganh?: number = undefined;
    @observable ten_nganh?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}

export class CompanyDetailContactPointModel {
    @observable name?: string = undefined;
    @observable phone?: string = undefined;
    @observable email?: string = undefined;
    @observable address?: string = undefined;
    @observable position?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}

export class CompanyDetailSumaryDetailModel {
    @observable id?: number = undefined;
    @observable active_contract?: number = undefined;
    @observable total_order?: number = undefined;
    @observable revenue?: number = undefined;
    @observable outstanding_debt?: number = undefined;
    @observable user_care: UserCare[] = [];
    @observable contact_point: ContactPoint[] = [];
    @observable company_id?: number = undefined;

    constructor() {
        makeObservable(this)
    }
}

export class UserCare {
    @observable email?: string = undefined;
    @observable fullname?: string = undefined;
    @observable username?: string = undefined;
    @observable user_roles?: string[] = [];
    @observable phone_number?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}

export class ContactPoint {
    @observable email?: string = undefined;
    @observable fullname?: string = undefined;
    @observable phone_number?: string = undefined;

    constructor() {
        makeObservable(this)
    }
}


export class CompanyDetailBankAccountModel {
    @observable id?: number = undefined
    @observable lead_id?: number = undefined
    @observable bank_id?: number = undefined
    @observable bank_name?: string = undefined
    @observable bankObject?: BanksModel = new BanksModel();
    @observable bank_code?: string = undefined
    @observable bank_bin?: string = undefined
    @observable bank_short_name?: string = undefined
    @observable bank_logo?: string = undefined
    @observable bank_transfer_supported?: number = undefined
    @observable bank_lookup_supported?: number = undefined
    @observable account_number?: string = undefined
    @observable account_name?: string = undefined
    @observable account_type?: number = 1 // 1: cá nhân 2: công ty
    @observable note?: string = undefined
    @observable is_default?: number = undefined
    @observable object_type?: number = undefined // 1 :lead, 2 công ty, 3: customer
    @observable object_id?: number = undefined

    @observable errorAccountHolder?: string = undefined;
    @observable errorBankName?: string = undefined;
    @observable errorAccountNumber?: string = undefined;
    @observable errorAccountType?: string = undefined;


    constructor() {
        makeObservable(this)
    }
}

// export enum BANK_ACCOUNT_TYPE {
//     PERSONAL = 1,
//     COMPANY = 2
// }

export enum COMPANIES_STATUS {
    IN_ACTIVE = 0, //Ngừng hoạt đông
    ACTIVE = 1, //Đang hoạt động
}

export class CompanyDefine {
    @observable id?: number = undefined
    @observable image_ids?: number[]
    // @observable type?: number = 2 // 2: company, 1: personal
    // @observable lead_id?: number = undefined
    @observable name?: string = undefined
    @observable tax_code?: string = undefined
    @observable email?: string = undefined
    @observable phone_number?: string = undefined
    @observable business_description?: string = undefined
    @observable province?: string = undefined
    @observable province_gso_id?: number = undefined
    @observable district?: string = undefined
    @observable district_gso_id?: number = undefined
    @observable ward?: string = undefined
    @observable ward_gso_id?: number = undefined
    @observable address?: string = undefined
    @observable position?: string = undefined
    @observable is_active?: COMPANIES_STATUS
    @observable is_active_title?: string = undefined
    @observable url?: string = undefined
    @observable fax?: string = undefined
    @observable global_name?: string = undefined
    @observable short_name?: string = undefined
    @observable representative?: string = undefined;
    @observable operating_day?: Moment = undefined;
    @observable start_date?: Moment = undefined;
    @observable user_care: UserCare[] = [];
    @observable contact_point: CompanyDetailContactPointModel[] = [];
    @observable sumary?: CompanyDetailSumaryDetailModel = new CompanyDetailSumaryDetailModel();
    @observable industry?: CompanyDetailFieldOfActivityModel[] = [];

}

export class DebtCompanyModel {
    @observable debt0To30?: number = 0
    @observable debt31To60?: number = 0
    @observable debt61To90?: number = 0
    @observable debt91To120?: number = 0
    @observable debt121To150?: number = 0
    @observable debtOver150?: number = 0
    @observable totalDebt?: number = 0
    constructor() {
        makeObservable(this)
    }
}