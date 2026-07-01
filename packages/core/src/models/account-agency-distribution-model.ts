import { makeObservable, observable } from "mobx";
import moment from "moment";
import { IProduct } from "../based/servers";
import { BankAccountModel } from "./bank-account-model";
import { CompanyModel } from "./company-model";
import { ContactJobModel } from "./contact-job-model";
import { ContactModel } from "./contact-model";
import { CustomerModel } from "./customer-model";


export class AccountAgencyListModel {
    @observable id?: number;
    @observable name?: string;
    @observable email?: string;
    @observable phone?: string;
    @observable address?: string;
    @observable level_distribution?: number[] = [];
    @observable agent_subject_type?: TYPE_ACCOUNT_AGENCY;

    constructor() {
        makeObservable(this);
    }
}

export class CreateAccountAgencyModel {
    @observable err_user_type?: string;
    @observable err_account?: string;
    @observable err_password?: string;
    @observable err_level_agent?: string;
    @observable err_area_activity?: string;
    @observable err_policy_agent?: string;
    @observable err_apply_date?: string;
    @observable err_code?: string
    @observable err_ores_id?: string

    @observable id?: number;
    @observable account?: string;
    @observable password?: string;

    @observable customer?: CustomerModel = new CustomerModel();
    @observable contact?: ContactModel = new ContactModel();
    @observable user_type?: USER_TYPE = undefined;
    @observable default_enterprise?: CompanyModel = new CompanyModel();
    @observable agent_subject_type?: TYPE_ACCOUNT_AGENCY;
    @observable area_activity?: number[] = []; // 1. không giới hạn, 2. Chỉ online, 3.Miền Bắc, 4.Miền Nam
    @observable level_agency?: TYPE_LEVEL_AGENCY; // 1. CTV môi giới, 2. CTV bán lẻ, 3. Đại lý môi giới, 4. Đại lý phân phối
                                    // 5. Đại lý môi giới và phân phối, 6. Nhà phân phối, 7. Đại lý cấp 1
    
    @observable default_bankAccount?: BankAccountModel = new BankAccountModel()
    @observable enterPriseDefaultBankAccount?: BankAccountModel = new BankAccountModel()
    @observable policy_distribution?: string;
    @observable apply_start_date?: string = moment().toISOString();
    @observable apply_end_date?: string;
    @observable is_apply_date_undefined?: boolean;

    @observable distributor_become?: CompanyModel = new CompanyModel();
    
    @observable product_service?: ProductServicesModel[] = [];
    @observable distribute_product_type?: TYPE_DISTRIBUTE = TYPE_DISTRIBUTE.PARTIAL;
    @observable priceTarget: number = 0;

    get getTheDefaultJobs(): ContactJobModel | undefined {
        let defaultJob: ContactJobModel | undefined
        if (this.user_type == USER_TYPE.CONTACT) {
            defaultJob = this.contact?.jobs?.find(x => x.is_default)
        }
        if (this.user_type == USER_TYPE.CUSTOMER) {
            defaultJob = this.customer?.jobs?.find(x => x.is_default)
        }
        return defaultJob
    }

    // variable for send code
    @observable step: number = 1;
    @observable isSubmitting: boolean = false;
    @observable sendStatus: SEND_STATUS_CODE | null = null;
    @observable isSendOresId: boolean = false;

    constructor() {
        makeObservable(this);
    }

    setStep = (step: number) => {
        this.step = step;
    }

    setIsSubmitting = (submitting: boolean) => {
        this.isSubmitting = submitting;
    }

    setIsSendOresId = (isSendCode: boolean) => {
        this.isSendOresId = isSendCode;
    }

    setSendStatus = (status: SEND_STATUS_CODE | null) => {
        this.sendStatus = status;
    }

    setPriceTarget = (value: number) => {
        this.priceTarget = value;
    }

}


export class ProductServicesModel extends IProduct {
    constructor() {
        super();
        makeObservable(this);
    }
}

export enum TYPE_ACCOUNT_AGENCY {
    INDIVIDUAL = 1,
    ORGANIZATION = 2
}

export enum SEND_STATUS_CODE {
    SUCCESS = 1,
    ERROR = 2,
    PENDING = 3,
    WROND_CODE = 4
}

export enum USER_TYPE {
    CUSTOMER = 1,
    CONTACT = 2
}

export enum TYPE_LEVEL_AGENCY {
    CTV_BROKERAGE = 1,
    CTV_RETAIL = 2,
    BROKER_AGENT = 3,
    DISTRIBUTION_AGENT = 4,
    BROKER_AND_DISTRIBUTION = 5,
    DISTRIBUTOR = 6,
    AGENCY_ONE = 7
}

export enum TYPE_DISTRIBUTE {
    ALL = 1,
    PARTIAL = 2

}