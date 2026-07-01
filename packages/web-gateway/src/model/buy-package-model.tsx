import { makeObservable, observable } from "mobx";

export class BuyPackageModel {
    @observable id?: number = undefined
    @observable name?: string = undefined
    @observable unit?: string = undefined
    @observable two_year_fee?: number = 0
    @observable monthy_fee?: number = 0
    @observable pricer_voucher?: number = 0
    @observable price_vat?: number = 0;
    @observable taxes?: ITaxes[] = [];
    @observable taxed?: ITaxes[] = [];
    @observable data_duration?: IDuration[] = [];
    @observable duration?: number = undefined
    @observable buyer_name?: string = undefined
    @observable buyer_email?: string = undefined
    @observable buyer_phone?: string = undefined
    @observable buyer_postal_code?: string = undefined
    @observable buyer_country?: string = undefined;
    @observable buyer_company_name?: string = undefined;
    @observable vat_company_name?: string = undefined;
    @observable vat_phone?: string = undefined;
    @observable vat_email?: string = undefined;
    @observable vat_city?: string = undefined;
    @observable vat_postal_code?: string = undefined;
    @observable vat_address?: string = undefined;
    @observable vat_country?: string = undefined;
    @observable code?: string = undefined;
    @observable buyer_address?: string = undefined;
    @observable coupon_code?: string = undefined;
    @observable name_package?: string = undefined;
    @observable has_vat_invoice?: boolean = false;
    @observable payment_method?: number = 1;
    @observable package: any;


    constructor() {
        makeObservable(this)
    }

    // get total_money() {
    //     let sum = this.data_duration?.find(x => x.key == this.duration)?.price
    //     return sum || 0
    // }

    get moneyTax() {
        if (this?.taxed!.length > 0) {
            return this?.taxed?.map(x => Number(x?.rate) * Number(this.data_duration?.find(x => x.key == this.duration)?.price) / 100).reduce((partialSum, a) => partialSum + a, 0);
        }
        return 0;
    }
    get totalAmount() {
        return (Number(this.data_duration?.find(x => x.key == this.duration)?.price) + Number(this.moneyTax)) - Number(this.pricer_voucher)

    }
    // get totaltax() {
    //            return this.product_list.map(x => x.totalTaxesExprected).reduce((partialSum, a) => partialSum + a, 0);
    // }


};


export class ITaxes {
    id?: number;
    name?: string;
    rate?: number;
};

export class IDuration {
    key?: string;
    label?: string;
    product_id?: number;
    price?: number;
}

export interface Params {
    company_id: number | undefined;
    product_id: any;
    duration: number | undefined;
    buyer_name: string | undefined;
    buyer_email: string | undefined;
    buyer_phone: string | undefined;
    buyer_postal_code: string | undefined;
    buyer_country: string | undefined;
    payment_method: string | undefined;
    buyer_company_name: string | undefined;
    buyer_address: string | undefined;
    has_vat_invoice?: number;
    product_group_id: number;
    price: number | undefined;
    discount_amount: number | undefined;
    grand_total: number | undefined;
    tax: number | undefined;
    code: string | null;
    vat_company_name?: string;
    vat_phone?: string;
    vat_email?: string;
    vat_postal_code?: string;
    vat_address?: string;
    vat_country?: string;
}