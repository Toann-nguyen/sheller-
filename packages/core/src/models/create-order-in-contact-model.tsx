import { makeAutoObservable, makeObservable, observable } from "mobx";
import moment from "moment";
import { IBill, OPTION_BACKDEPOSIT, OPTION_PAYMENT_ONE_DEPOSIT_TYPE, OPTION_PAYOFF, OPTION_TIME_PAYMENT_DEPOSIT, ORDER_PAY_TYPE, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE } from "../based/servers";
import { AddressModel, ContactJobModel, ContactRelationModel, IPOS, IWarehouseAddress, ProductOrderModel, SetupShippingFeeModal, ShippingPartnerModel, TaxAddressModel } from "../models";

export class OptionDeposit {
    total_pay!: number;
    is_deposit?: boolean;
    deposit_money!: number;
    option_one_deposit: {
        type?: OPTION_PAYMENT_ONE_DEPOSIT_TYPE;
        day?: number;
    } = {
            type: undefined,
            day: undefined
        };
    back_deposit: {
        type?: OPTION_BACKDEPOSIT;
        day?: number;
    } = {
            type: undefined,
            day: undefined
        };
    deposit_money_option: {
        type?: OPTION_TIME_PAYMENT_DEPOSIT,
        day?: number,
    } = {
            type: undefined,
            day: undefined
        };
    data_deposit: {
        day: number;
        price: number;
    }[] = [];
    constructor() {
        makeAutoObservable(this)
    }
}

export enum BUYER_FOR {
    ME = 1,
    BUSINESS = 2,
    OTHER = 3,
}

export enum SHIPPING_TO_TYPE {
    ADDRESS = 1,
    RELATIONSHIP = 2,
    COMPANY = 3,
    POS = 4,
    WAREHOUSE = 5,
}
export class CreateOrderProductData {
    @observable products: ProductOrderModel[] = [];
    @observable step: 'order' | "shipping" | "create_order" | "payment" = 'order';
    @observable discount: number = 0;
    @observable address_shipping?: AddressModel = undefined;
    @observable tax_address?: TaxAddressModel = undefined;
    @observable shipping_policy_selected?: SetupShippingFeeModal = undefined;

    @observable paymentMethod?: string = undefined;
    @observable payment_method_id?: number = undefined;
    @observable money_account_id?: number = undefined;
    @observable address_of_contact: AddressModel[] = []
    @observable tax_address_of_contact: TaxAddressModel[] = []

    @observable orderResponse: any = undefined;
    @observable bills?: any = undefined;
    @observable inComePlanes?: IBill[] = undefined


    @observable shipping_type?: SHIPPING_TYPE = SHIPPING_TYPE.BY_VENDOR;
    @observable ship_vendor_id?: any = undefined;
    @observable shippign_vendor?: ShippingPartnerModel = undefined;

    @observable warehouse?: IWarehouseAddress = undefined;
    @observable pos?: IPOS = undefined;
    @observable location_type: "WAREHOUSE" | "POS" = "WAREHOUSE";
    @observable seller_location?: IWarehouseAddress & IPOS = undefined;

    @observable receive_at_pos_id?: any = undefined;
    @observable shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE = undefined;
    @observable shipping_fee: number = 0;
    @observable shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE = undefined;
    @observable shipping_fee_for_buyer: number = 0;
    @observable shipping_fee_for_seller: number = 0;
    @observable shipping_fee_in_separate_bill?: boolean = undefined;

    @observable require_shipping: boolean = false;
    @observable require_shipping_policy: boolean = false;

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

    @observable buyer?: {
        id?: number;
        name?: string;
        phone?: string;
        address?: AddressModel;
    } = {
            id: undefined,
            name: undefined,
            phone: undefined,
            address: undefined
        };

    @observable buyer_for: BUYER_FOR = BUYER_FOR.ME;
    @observable buyer_for_me?: {
        id?: number;
        name?: string;
        phone?: string;
        address?: AddressModel;
    } = {
            id: undefined,
            name: undefined,
            phone: undefined,
            address: undefined
        };

    @observable buyer_for_other?: ContactRelationModel = undefined;
    @observable buyer_for_business?: ContactJobModel = undefined;
    @observable shipping_to_warehouse?: IWarehouseAddress = undefined;
    @observable shipping_to_pos?: IPOS = undefined;
    @observable shipping_to_relationship?: ContactRelationModel = undefined;
    @observable shipping_to_company?: ContactJobModel = undefined;
    @observable shipping_to_address?: AddressModel = undefined
    @observable shipping_to_type?: SHIPPING_TO_TYPE = SHIPPING_TO_TYPE.ADDRESS; // đây là type của phần thông tin địa chỉ nhận hàng: Kho, POS, Địa chỉ KH, Quan hệ, công ty
    @observable shipping_to_option: "ONLINE" | "SPECIFIC" = "SPECIFIC"; //đây là option điểm nhận hàng online hoặc địa chỉ cụ thể

    constructor() {
        makeObservable(this)
    }

    get total_price() {
        let price = 0;
        this.products.forEach(x => {
            x.config?.quantity?.forEach(obj => {
                price += obj.price! * obj.quantity!;
            })
        })
        return price;
    }

    get total_amount() {
        let price = 0;
        this.products.forEach(x => {
            x.config?.quantity?.forEach(obj => {
                price += obj.price! * obj.quantity!;
            })
            price -= (x.config?.discount || 0)
        })
        return price;
    }
    get total_discount() {
        return this.products.map(x => (Number(x.config?.discount || 0))).reduce((partialSum, a) => partialSum + a, 0) + (this.discount ? Number(this.discount) : 0);
    }

    get totalTax() {
        let priceTax = 0;
        this.products.forEach(x => {
            let totalPrice = 0;

            x.config?.quantity?.forEach((temp) => {
                totalPrice += temp.price! * temp.quantity!;
            })
            x.product?.taxes?.forEach((obj) => {
                priceTax += obj.rate! * totalPrice / 100
            })
        })
        return priceTax;
    }

    get total_payment_price() {
        let feeShipping = 0;
        if (this.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
            feeShipping = this.shipping_fee_for_buyer;
        }
        return this.total_amount - (this.discount ? this.discount : 0) + this.totalTax + feeShipping;
    }
    get total_payment_price_plan() {
        let feeShipping = 0;
        if (this.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
            feeShipping = this.shipping_fee_for_buyer;
        }
        return this.total_amount - (this.discount ? this.discount : 0) + this.totalTax + feeShipping;
    }

    get hideSelectPayment() {
        let hideSelect = false;
        if (this.option_payment === ORDER_PAY_TYPE.NO_PAY) {
            hideSelect = true;
        }
        if (this.option_payment === ORDER_PAY_TYPE.MULTIPLE) {
            let listCheckShow = this.option_deposit?.data_deposit.filter(x => moment(x.day).format('DDMMYYYY') === moment().format('DDMMYYYY'))
            if (this.option_deposit?.is_deposit
                && moment(this.option_deposit?.deposit_money_option.day).format('DDMMYYYY') !== moment().format('DDMMYYYY')
                && listCheckShow?.length === 0
            ) {
                hideSelect = false;
            }
            if (!this.option_deposit?.is_deposit && listCheckShow?.length === 0) {
                hideSelect = false;
            }
        }
        if (this.option_payment === ORDER_PAY_TYPE.PAYOFF) {
            // if (this.option_deposit?.is_deposit && moment(this.option_deposit.option_one_deposit.day).format('DDMMYYYY') !== moment().format('DDMMYYYY') && moment(this.option_deposit?.deposit_money_option.day).format('DDMMYYYY') !== moment().format('DDMMYYYY')) {
            //     hideSelect = true;
            // }
            // if (moment(this.option_deposit?.option_one_deposit.day).format('DDMMYYYY') !== moment().format('DDMMYYYY')) {
            //     hideSelect = true;
            // }
            hideSelect = false;
        }
        return hideSelect;
    }
}