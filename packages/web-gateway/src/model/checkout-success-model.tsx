
export class CheckoutSuccessModel {

    id?: number;
    name?: string;
    price?: number;
    grand_total?: number;
    user: any;
    package: any;
    products?: any[];
    discount_amount?: any;
    tax?: number
    monthy_fee?: number;
    tax_money?: number;
    buyer_information: any;
}