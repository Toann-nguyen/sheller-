import { makeObservable, observable } from "mobx";
import moment from "moment";
import { AddressModel, OptionDeposit, ProductOrderModel, TaxAddressModel } from ".";
import { IOrder, OPTION_PAYOFF, ORDER_PAY_TYPE, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE } from "../based/servers";

export class OrderCreateBillData {
    @observable products: ProductOrderModel[] = [];
    @observable step: 'order' | "shipping" | "create_order" | "payment" = 'order';
    @observable discount: number = 0;
    @observable address_shipping?: AddressModel = undefined;
    @observable tax_address?: TaxAddressModel = undefined;

    @observable paymentMethod?: string = undefined;
    @observable payment_method_id?: number = undefined;
    @observable money_account_id?: number = undefined;
    @observable address_of_contact: AddressModel[] = []
    @observable tax_address_of_contact: TaxAddressModel[] = []

    @observable orderResponse: any = undefined;
    @observable bills?: any = undefined;

    @observable shipping_type?: SHIPPING_TYPE = undefined;
    @observable ship_vendor_id?: any = undefined;
    @observable receive_at_pos_id?: any = undefined;
    @observable shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE = undefined;
    @observable shipping_fee: number = 0;
    @observable shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE = undefined;
    @observable shipping_fee_for_buyer: number = 0;
    @observable shipping_fee_for_seller: number = 0;
    @observable shipping_fee_in_separate_bill?: boolean = undefined;

    @observable people_payment_shipping?: any = undefined;
    @observable option_payment?: ORDER_PAY_TYPE = undefined;
    @observable export_vat?: boolean = false;
    @observable lead_id?: number = undefined;
    @observable customer_id?: number = undefined;
    @observable option_payoff?: {
        type: OPTION_PAYOFF,
        day?: number,
    } = {
            type: OPTION_PAYOFF.NOW,
            day: moment().valueOf()
        }
    @observable option_deposit?: OptionDeposit = {
        total_pay: 1,
        is_deposit: false,
        deposit_money: 0,
        back_deposit: {
            // type: OPTION_BACKDEPOSIT.END,
            type: undefined,
            day: undefined
        },
        deposit_money_option: {
            type: undefined,
            day: undefined
            // type: OPTION_TIME_PAYMENT_DEPOSIT.NOW
        },
        data_deposit: [{
            day: moment().valueOf(),
            price: 0,
        }],
        option_one_deposit: {
            type: undefined,
            day: undefined
            // type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW
        }
    }

    @observable orderDetail?: IOrder = undefined;

    constructor() {
        makeObservable(this)
    }


    get total_price() {
        return this.orderDetail?.grand_total;
    }

    get total_amount() {
        return this.products.map(x => (Number(x.config?.qty) * Number(x.config?.price) - Number(x.config?.discount || 0))).reduce((partialSum, a) => partialSum + a, 0);
    }
    get total_discount() {
        return this.orderDetail?.discount_amount || 0;
    }
    get totalTax() {
        return this.orderDetail?.tax_total;
    }
    get total_payment_price() {
        return this.orderDetail?.value_total;
    }


    get total_payment_price_plan() {
        return this.orderDetail?.value_total || 0;
    }

    // get total_payment_price() {
    //     let feeShipping = 0;
    //     if (this.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
    //         feeShipping = this.shipping_fee_for_buyer;
    //     }
    //     return this.total_amount - (this.discount ? this.discount : 0) + this.totalTax + feeShipping;
    // }
    // get total_payment_price_plan() {
    //     let feeShipping = 0;
    //     if (!this.shipping_fee_in_separate_bill) {
    //         feeShipping = this.shipping_fee_for_buyer;
    //     }
    //     return this.total_amount - (this.discount ? this.discount : 0) + this.totalTax + feeShipping;
    // }


}