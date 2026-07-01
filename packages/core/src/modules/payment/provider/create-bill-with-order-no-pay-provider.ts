
import { makeObservable, observable } from "mobx";
import moment from "moment";
import { ContactAPI, OPTION_PAYOFF, ORDER_PAY_TYPE, OrderAPI } from "../../../based/servers";
import { AddressModel, BagRealmModel, ContactModel, CustomerModel, OptionDeposit, TaxAddressModel } from "../../../models";

export class CreateBillWithOrderNoPayProvider {
    @observable orderDetail: any;
    @observable contact?: ContactModel;
    @observable customer?: CustomerModel;
    @observable products: BagRealmModel[] = [];
    @observable shipping_type?: any;
    @observable shipping_partner?: any;
    @observable people_payment_shipping?: any;
    @observable productsPayment: BagRealmModel[] = [];
    @observable option_payment?: ORDER_PAY_TYPE;
    @observable export_vat?: boolean = false;
    @observable lead_id?: number;
    @observable customer_id?: number;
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
        },
        deposit_money_option: {
            // type: OPTION_TIME_PAYMENT_DEPOSIT.NOW
        },
        data_deposit: [{
            day: moment().valueOf(),
            price: 0,
        }],
        option_one_deposit: {
            // type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW
        }
    }
    @observable discount?: number;
    @observable address_shipping?: AddressModel;
    @observable tax_address?: TaxAddressModel;

    @observable paymentMethod?: string;
    @observable payment_method_id?: number;
    @observable money_account_id?: number;
    @observable address_of_contact: AddressModel[] = []
    @observable tax_address_of_contact: TaxAddressModel[] = []

    @observable orderResponse: any;
    @observable bills?: any;

    @observable shipping_fee_in_separate_bill?: boolean = undefined;

    constructor() {
        makeObservable(this)
    }

    onValidate() {
        // if (!this.orders) {
        //     Alert.alert('Thông báo', 'Vui lòng chọn đơn hàng');
        //     return false;
        // }
        // if (this.amount === 0) {
        //     Alert.alert('Thông báo', 'Nhập số tiền thu lần này');
        //     return false;
        // }
        // if (!this.payment_method_id) {
        //     Alert.alert('Thông báo', 'Vui lòng chọn tài khoản thanh toán');
        //     return false;
        // }
        // if (!this.money_account_id) {
        //     Alert.alert('Thông báo', 'Vui lòng chọn tài khoản thanh toán');
        //     return false;
        // }
        return true;
    }

    async initCustomer(customer_id) {
        this.customer_id = customer_id;
        ContactAPI.listTaxAddress({ customer_id: customer_id }).then(resTaxAddress => {
            if (resTaxAddress.Status) {
                this.tax_address_of_contact = resTaxAddress.Data.data;
                if (!this.tax_address)
                    this.tax_address = resTaxAddress.Data.data.find(x => x.is_default === 1)
            }
        })

    }

    async init(lead_id) {
        this.lead_id = lead_id;
        ContactAPI.listTaxAddress({ lead_id: lead_id }).then(resTaxAddress => {
            if (resTaxAddress.Status) {
                this.tax_address_of_contact = resTaxAddress.Data.data;
                if (!this.tax_address)
                    this.tax_address = resTaxAddress.Data.data.find(x => x.is_default === 1)
            }
        })

    }

    async onSubmit() {
        let params: any = {
            order: {
                pay_type: this.option_payment,
                tax_address_id: this.tax_address?.id
            },
        }

        let deposit: any = undefined;
        if (this.option_deposit?.is_deposit) {
            deposit = {
                amount: this.option_deposit.deposit_money,
                pay_date: moment(this.option_deposit.deposit_money_option.day).format('YYYY-MM-DD'),
                return_type: this.option_deposit.back_deposit.type,
                pay_type: this.option_deposit.deposit_money_option.type,
                return_date: moment(this.option_deposit.back_deposit.day).format('YYYY-MM-DD'),
            }
        }

        let times = this.option_deposit?.data_deposit.map((item) => {
            return {
                amount: item.price,
                pay_date: moment(item.day).format('YYYY-MM-DD'),
            }
        })

        if (ORDER_PAY_TYPE.PAYOFF === this.option_payment) {
            times = [{
                amount: this.total_payment_price,
                pay_date: moment(this.option_deposit?.option_one_deposit.day).format('YYYY-MM-DD'),
            }]
        }


        params.payment_plans = {
            deposit: deposit,
            times: times
        }

        const res = await OrderAPI.updateOrderCreateBills(this.orderDetail.id, params)
        if (res.Status) {
            this.clear();
            return true;
        }
        return false
    }

    clear() {

    }

    get total_price() {
        return this.orderDetail?.grand_total;
    }

    get total_amount() {
        return this.products.map(x => (Number(x.config?.qty) * Number(x.config?.price) - Number(x.config?.discount || 0))).reduce((partialSum, a) => partialSum + a, 0);
    }
    get total_discount() {
        return this.orderDetail.discount_amount;
    }
    get totalTax() {
        return this.orderDetail?.tax_total;
    }
    get total_payment_price() {
        return this.orderDetail?.value_total;
    }
}
