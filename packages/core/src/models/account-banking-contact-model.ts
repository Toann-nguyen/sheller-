import { makeObservable, observable } from "mobx";
import { OBJECT_TYPE_BANK_ACCOUNT } from "./bank-account-model";

export class AccountBankingContactModel {
    @observable id?: number = undefined
    @observable lead_id?: number = undefined
    @observable customer_id?: number = undefined
    @observable object_id?: number = undefined
    @observable object_type?: OBJECT_TYPE_BANK_ACCOUNT = undefined
    @observable bank_id?: number = undefined
    @observable bank_name?: string = undefined
    @observable bank_code?: string = undefined
    @observable bank_bin?: string = undefined
    @observable bank_short_name?: string = undefined
    @observable bank_logo?: string = undefined
    @observable bank_transfer_supported?: number = undefined
    @observable bank_lookup_supported?: number = undefined
    @observable account_number?: string = undefined
    @observable account_name?: string = undefined
    @observable account_type?: BANK_ACCOUNT_TYPE = BANK_ACCOUNT_TYPE.PERSONAL // 1: cá nhân, 2: công ty
    @observable note?: string = undefined
    @observable is_default?: number = undefined // 1: default 0: not default

    constructor() {
        makeObservable(this)
    }
}

export enum BANK_ACCOUNT_TYPE {
    PERSONAL = 1,
    COMPANY = 2
}