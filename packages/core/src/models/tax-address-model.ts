import { makeObservable, observable } from "mobx";

export class TaxAddressModel {
    @observable id?: number;
    @observable lead_id?: number = undefined;
    @observable customer_id?: number = undefined;
    @observable tax_code?: string = undefined;
    @observable business_name?: string = undefined;
    @observable address?: string = undefined;
    @observable buyer_name?: string = undefined;
    @observable phone_number?: string = undefined;
    @observable email?: string = undefined;
    @observable is_default: boolean = false;
    @observable province_gso_id?: string = undefined
    @observable province?: string = undefined
    @observable district_gso_id?: string = undefined
    @observable district?: string = undefined
    @observable ward_gso_id?: string = undefined
    @observable ward?: string = undefined

    constructor() {
        makeObservable(this)
    }

    fromJson(params) {
        this.id = params?.id;
        this.lead_id = params.lead_id;
        this.tax_code = params.tax_code;
        this.business_name = params.business_name;
        this.address = params.address;
        this.buyer_name = params.buyer_name;
        this.phone_number = params.phone_number;
        this.email = params.email;
        this.is_default = params.is_default === 1 ? true : false;
    }
}