import { tronLog } from "app-common";
import { AddressModel, ContactModel, CustomerModel, IWarehouseAddress, ORDER_TYPE, ProductOrderModel, TaxAddressModel } from "core-model";
import { BagSchemaModel } from "core-realm";
import { ContactAPI, CustomerAPI, IBill, IOrderCreate, ISaleOrderItem, OPTION_BACKDEPOSIT, OPTION_PAYMENT_ONE_DEPOSIT_TYPE, OPTION_PAYOFF, OPTION_TIME_PAYMENT_DEPOSIT, ORDER_PAY_TYPE, OrderAPI, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE } from "core-server";
import { makeObservable, observable } from "mobx";
import { getPersistedStore } from "mobx-persist-store";
import moment from "moment";
import { Alert } from "react-native";

export class OptionDeposit {
    total_pay!: number;
    is_deposit?: boolean;
    deposit_money!: number;
    option_one_deposit!: {
        type?: OPTION_PAYMENT_ONE_DEPOSIT_TYPE;
        day?: number;
    };
    back_deposit!: {
        type?: OPTION_BACKDEPOSIT;
        day?: number;
    };
    deposit_money_option!: {
        type?: OPTION_TIME_PAYMENT_DEPOSIT,
        day?: number,
    };
    data_deposit!: {
        day: number;
        price: number;
    }[];
}

export class OrderStore {
    @observable products: ProductOrderModel[] = [];
    @observable shipping_type?: SHIPPING_TYPE;
    @observable ship_vendor_id?: any;
    @observable receive_at_pos_id?: any;
    @observable warehouse?: IWarehouseAddress = undefined;
    @observable shipping_fee_pay_type?: SHIPPING_FEE_PAY_TYPE;
    @observable contact?: ContactModel;
    @observable customer?: CustomerModel;

    @observable people_payment_shipping?: any;
    @observable productsPayment: BagSchemaModel[] = [];
    @observable option_payment?: ORDER_PAY_TYPE;
    @observable export_vat?: boolean = false;
    @observable lead_id?: number = undefined
    @observable customer_id?: number = undefined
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
    @observable discount?: number = undefined
    @observable address_shipping?: AddressModel = undefined
    @observable tax_address?: TaxAddressModel = undefined

    @observable paymentMethod?: string = undefined
    @observable payment_method_id?: number = undefined
    @observable money_account_id?: number = undefined
    @observable address_of_contact: AddressModel[] = []
    @observable tax_address_of_contact: TaxAddressModel[] = []

    @observable orderResponse: any = undefined;
    @observable bills?: IBill[] = undefined;

    @observable shipping_fee_in_separate_bill?: boolean = undefined;
    @observable shipping_fee_buyer_pay_type?: SHIPPING_FEE_BUYER_PAY_FOR_TYPE = undefined;
    @observable shipping_fee_for_buyer: number = 0;
    @observable shipping_fee_for_seller: number = 0;
    @observable shipping_fee: number = 0;

    constructor() {
        makeObservable(this)
    }

    async init(lead_id) {

        this.lead_id = lead_id;
        ContactAPI.listAddress({ lead_id: lead_id }).then(resAddress => {
            if (resAddress.Status) {
                this.address_of_contact = resAddress.Data.data;
                if (!this.address_shipping)
                    this.address_shipping = resAddress.Data.data.find(x => x.is_default === 1)
            }
        })

        ContactAPI.detailContact(lead_id).then(res => {
            if (res.Status) {
                this.contact = res.Data.data
            }
        })

        ContactAPI.listTaxAddress({ lead_id: lead_id }).then(resTaxAddress => {
            if (resTaxAddress.Status) {
                this.tax_address_of_contact = resTaxAddress.Data.data;
                if (!this.tax_address)
                    this.tax_address = resTaxAddress.Data.data.find(x => x.is_default === 1)
            }
        })

    }

    async initCustomer(customer_id) {

        this.customer_id = customer_id;
        CustomerAPI.listAddress({ customer_id: customer_id }).then(resAddress => {
            if (resAddress.Status) {
                this.address_of_contact = resAddress.Data.data;
                if (!this.address_shipping)
                    this.address_shipping = resAddress.Data.data.find(x => x.is_default === 1)
            }
        })

        CustomerAPI.detailCustomer(customer_id).then(res => {
            if (res.Status) {
                this.customer = res.Data.data
            }
        })

        CustomerAPI.listTaxAddress({ customer_id: customer_id }).then(resTaxAddress => {
            if (resTaxAddress.Status) {
                this.tax_address_of_contact = resTaxAddress.Data.data;
                if (!this.tax_address)
                    this.tax_address = resTaxAddress.Data.data.find(x => x.is_default === 1)
            }
        })

    }

    async createOrder(paynow: boolean = false) {
        try {
            let params: IOrderCreate = new IOrderCreate();
            this.products.forEach(element => {
                let product = element.product
                let item = new ISaleOrderItem();
                item.characteristics = element.product?.characteristics
                item.counting_units = element.product?.counting_units;
                item.image_ids = element.product?.image_ids;
                item.product_id = product?.id;
                item.name = product?.name;
                item.sku = product?.sku;
                item.barcode = product?.barcode;
                if (product?.children && product.children.length > 0) {
                    let resultProduct = product.children.find(x => x.id === element.config?.child_id);
                    item.product_id = resultProduct?.id;
                    item.name = resultProduct?.name;
                    item.parent_id = product?.id;
                    item.sku = resultProduct?.sku;
                    item.barcode = resultProduct?.barcode;
                    if (resultProduct?.options && resultProduct?.options?.length > 0)
                        item.super_attributes = resultProduct?.options;
                }
                item.quantity = element.config?.quantity?.map((obj) => {
                    return {
                        qty_ordered: obj.quantity,
                        counting_unit_id: obj.counting_unit_id,
                        counting_unit_name: obj.counting_unit_name,
                        price: obj.price,
                        real_price: obj.price,
                    }
                });
                item.discount = element.config?.discount;
                item.taxes = element.product?.taxes || [];
                params.sale_order_items.push(item);
            });
            let grand_total = 0;
            params.sale_order_items.forEach((saleItem) => {
                saleItem.quantity?.forEach((quantityItem) => {
                    grand_total += Number(quantityItem.real_price) * Number(quantityItem.qty_ordered)
                })
            })


            params.order = {
                shipping_fee_pay_type: this?.people_payment_shipping,
                shipping_type: this?.shipping_type,
                ship_vendor_id: this?.ship_vendor_id,
                receive_at_pos_id: this?.receive_at_pos_id,
                lead_id: this.lead_id,
                customer_id: this.customer_id,
                grand_total: grand_total,
                discount_amount: this?.discount ? Number(this?.discount) : 0,
                tax_address_id: this?.tax_address?.id,
                shipping_to_name: this?.address_shipping?.name,
                shipping_to_phone_number: this?.address_shipping?.phone_number,
                shipping_to_email: undefined,
                paynow: paynow,
                payment_method: this?.paymentMethod,
                payment_method_id: this?.payment_method_id,
                money_account_id: this?.money_account_id,
                pay_type: this?.option_payment,
                shipping_fee_buyer_pay_type: this?.shipping_fee_buyer_pay_type,
                shipping_fee_for_buyer: this?.shipping_fee_for_buyer,
                shipping_fee_for_seller: this?.shipping_fee_for_seller,
                shipping_fee_in_separate_bill: this?.shipping_fee_in_separate_bill,
                shipping_fee: this?.shipping_fee || 0,
                type: [ORDER_TYPE.TYPE_TELESALES],
                receive_at_warehouse_info: this.warehouse,


            }
            if (this.lead_id) {
                params.order = {
                    ...params.order,
                    buyer_name: this.contact?.firstname + " " + this.contact?.middlename + " " + this.contact?.lastname,
                    buyer_email: this.contact?.email_default || this.contact?.email,
                    buyer_phone_number: this.contact?.phone_default || this.contact?.phone_number,
                    buyer_province_gso_id: this.contact?.default_address?.province_gso_id,
                    buyer_district_gso_id: this.contact?.default_address?.district_gso_id,
                    buyer_ward_gso_id: this.contact?.default_address?.ward_gso_id,
                }
            }

            if (this.customer_id) {
                params.order = {
                    ...params.order,
                    buyer_name: this.customer?.name,
                    buyer_email: this.customer?.email_default || this.customer?.email,
                    buyer_phone_number: this.customer?.phone_default || this.customer?.phone_number,
                    buyer_province_gso_id: this.customer?.default_address?.province_gso_id,
                    buyer_district_gso_id: this.customer?.default_address?.district_gso_id,
                    buyer_ward_gso_id: this.customer?.default_address?.ward_gso_id,
                }
            }

            if (this.contact?.default_address) {
                params.order.buyer_address = this.contact?.default_address?.address + ", " + this.contact?.default_address?.ward + ", " + this.contact?.default_address?.district + ", " + this.contact?.default_address?.province;
            }
            if (this.customer?.default_address) {
                params.order.buyer_address = this.customer?.default_address?.address + ", " + this.customer?.default_address?.ward + ", " + this.customer?.default_address?.district + ", " + this.customer?.default_address?.province;
            }

            if (this?.address_shipping) {
                params.order.shipping_to_address = this?.address_shipping?.address + ", " + this?.address_shipping?.ward + ", " + this?.address_shipping?.district + ", " + this?.address_shipping?.province;
            }

            if (this.shipping_type == SHIPPING_TYPE.BY_VENDOR) {
                params.order.shipping_to_name = this?.address_shipping?.name
                params.order.shipping_to_phone_number = this?.address_shipping?.phone_number
                params.order.shipping_to_province_gso_id = this?.address_shipping?.province_gso_id
                params.order.shipping_to_district_gso_id = this?.address_shipping?.district_gso_id
                params.order.shipping_to_ward_gso_id = this?.address_shipping?.ward_gso_id
                params.order.shipping_to_address = this?.address_shipping?.address
            }

            params.shipping_address = this?.address_shipping;
            let deposit: any = undefined;
            if (this?.option_deposit?.is_deposit) {
                deposit = {
                    amount: this?.option_deposit.deposit_money,
                    pay_date: moment(this?.option_deposit.deposit_money_option.day).format('YYYY-MM-DD'),
                    return_type: this?.option_deposit.back_deposit.type,
                    pay_type: this?.option_deposit.deposit_money_option.type,
                    return_date: moment(this?.option_deposit.back_deposit.day).format('YYYY-MM-DD'),
                }
            }

            let times = this?.option_deposit?.data_deposit.map((item) => {
                return {
                    amount: item.price,
                    pay_date: moment(item.day).format('YYYY-MM-DD'),
                }
            })
            if (ORDER_PAY_TYPE.PAYOFF === this?.option_payment) {
                times = [{
                    amount: this?.total_payment_price,
                    pay_date: moment(this?.option_deposit?.option_one_deposit.day).format('YYYY-MM-DD'),
                }]
            }

            if (this?.option_payment !== ORDER_PAY_TYPE.NO_PAY)
                params.payment_plans = {
                    deposit: deposit,
                    times: times
                }

            const res = await OrderAPI.createOrder(params);
            if (res.Status) {
                this.orderResponse = res.Data.data
                return true;
            } else {
                Alert.alert('Thông báo', res.Message)
                return false;
            }
        } catch (e) {
            tronLog('e', e)
            Alert.alert('Thông báo', 'Có lỗi xảy ra. Vui lòng thử lại sau')
            return false;
        }
    }

   


    async clear() {

    }

    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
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
                hideSelect = true;
            }
            if (!this.option_deposit?.is_deposit && listCheckShow?.length === 0) {
                hideSelect = true;
            }
        }
        if (this.option_payment === ORDER_PAY_TYPE.PAYOFF) {
            if (this.option_deposit?.is_deposit && moment(this.option_deposit.option_one_deposit.day).format('DDMMYYYY') !== moment().format('DDMMYYYY') && moment(this.option_deposit?.deposit_money_option.day).format('DDMMYYYY') !== moment().format('DDMMYYYY')) {
                hideSelect = true;
            }
            if (moment(this.option_deposit?.option_one_deposit.day).format('DDMMYYYY') !== moment().format('DDMMYYYY')) {
                hideSelect = true;
            }
        }
        return hideSelect;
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
        if (!this.shipping_fee_in_separate_bill) {
            feeShipping = this.shipping_fee_for_buyer;
        }
        return this.total_amount - (this.discount ? this.discount : 0) + this.totalTax + feeShipping;
    }

}