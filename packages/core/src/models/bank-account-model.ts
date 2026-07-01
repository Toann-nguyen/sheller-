import { makeObservable, observable } from "mobx";

export class BankAccountModel {
    @observable id?: number | string = undefined;
    @observable lead_id?: number | string = undefined;
    @observable customer_id?: number | string = undefined;
    @observable bank_id?: number | string = undefined;
    @observable bank_name?: string = undefined;
    @observable bank_code?: string = undefined;
    @observable bank_bin?: string = undefined;
    @observable bank_short_name?: string = undefined;
    @observable bank_logo?: string = undefined;
    @observable bank_transfer_supported?: number | string = undefined;
    @observable bank_lookup_supported?: number | string = undefined;
    @observable account_number?: string = undefined;
    @observable account_name?: string = undefined;
    @observable account_type?: BANK_ACCOUNT_TYPE = undefined; // 1: cá nhân, 2: công ty
    @observable note?: string = undefined;
    @observable is_default: number = 1;
    @observable object_type?: OBJECT_TYPE_BANK_ACCOUNT = undefined;
    @observable object_id?: number = undefined;

    constructor() {
        makeObservable(this);
    }
}

export enum BANK_ACCOUNT_TYPE {
    PERSONAL = 1,
    COMPANY = 2
}

export enum OBJECT_TYPE_BANK_ACCOUNT {
    LEAD = 1,
    COMPANY = 2,
    CUSTOMER = 3,
    VENDOR = 4,
    EMPLOYEE = 5,
}