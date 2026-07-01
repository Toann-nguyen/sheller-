import { makeObservable, observable } from "mobx";

export class MoneyAccountModel {
    @observable id?: number = undefined;
    @observable code?: string = undefined;
    @observable number?: string = undefined;
    @observable owner?: string = undefined;
    @observable bank_name?: string = undefined;
    @observable bank_bin?: string = undefined;
    @observable bank_logo?: string = undefined;
    @observable account_type?: { id?: MONEY_ACCOUNT_TYPE, name?: string, text?: string } = undefined;
    @observable payment_methods?: MONEY_ACCOUNT_PAYMENT_METHOD[] = [];
    @observable is_active?: MONEY_ACCOUNT_STATUS = MONEY_ACCOUNT_STATUS.ACTIVE;
    @observable description: string = '';
    @observable created_at?: string = undefined;
    @observable amount?: number = 0;
    @observable balance?: string = "0";
    @observable is_default?: number = 1;

    constructor() {
        makeObservable(this);
    }
}

export interface MONEY_ACCOUNT_PAYMENT_METHOD {
    id: number,
    name: string
    code: string
}

export enum MONEY_ACCOUNT_TYPE {
    PERSONAL = 1,
    COMPANY = 2
}

export enum MONEY_ACCOUNT_STATUS {
    INACTIVE = 0,
    ACTIVE = 1,
}