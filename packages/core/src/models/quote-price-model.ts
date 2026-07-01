import { makeAutoObservable, observable } from "mobx";

export class QuotePriceModel {
    @observable id!: number;
    @observable name?: string;
    @observable total_amount_money: number = 0;
    @observable total_amount_tax: number = 0;
    @observable total_amount: number = 0;
    @observable customer_data?: {
        id: number
        firstname?: string
        middlename?: string
        lastname?: string,
        fullname?: string
    };
    @observable start_date?: string;
    @observable end_date?: string;
    @observable created_at?: string;
    @observable created_by_id?: number;
    @observable created_by_name?: string;

    constructor() {
        makeAutoObservable(this);
    }

}