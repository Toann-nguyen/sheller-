import { makeObservable, observable } from "mobx";
// import { Alert } from "react-native";
import { v4 } from "uuid";
import { responseError, responseSuccess } from "../../../based/common";
import { IOrderCreate, ISaleOrderItem, ORDER_PAY_TYPE, OrderAPI } from "../../../based/servers";
import { BagRealmModel, ContactModel } from "../../../models";

export class CreateOrderPosProvider {
    @observable id = v4();
    @observable dataProduct: BagRealmModel[] = [];
    @observable contact?: ContactModel;
    @observable discount: number = 0;

    @observable isCreateNew: boolean = true;

    @observable paymentMethod?: any;
    @observable money_account_id?: number;
    @observable is_anonymous = true;
    @observable warehouse?: any;

    constructor() {
        makeObservable(this)
    }


    async createOrderWithAnonymous(paynow: boolean = false) {
        let params: IOrderCreate = new IOrderCreate();
        this.dataProduct.forEach(element => {
            let product = JSON.parse(element.product)
            let item = new ISaleOrderItem();
            if (product.children && product.children.length > 0) {
                let resultProduct = product.children.find(x => x.sku === element.config?.sku);
                item.id = resultProduct.id;
                item.name = resultProduct.name;
                item.sku = resultProduct.sku;
            } else {
                item.id = product.id;
                item.name = product.name;
                item.sku = product.sku;
            }
            item.price = element.config?.price;
            item.qty_ordered = element.config?.qty;
            item.real_price = element.config?.price;

            item.discount = element.config?.discount;
            item.taxes = element.product?.taxes;
            params.sale_order_items.push(item);
        });
        params.order = {
            is_pos_order: true,
            grand_total: params.sale_order_items.map(x => (Number(x.real_price) * Number(x.qty_ordered))).reduce((partialSum, a) => partialSum + a, 0),
            discount_amount: this.discount ? Number(this.discount) : 0,
            paynow: paynow,
            payment_method: this.paymentMethod.name,
            payment_method_id: this.paymentMethod.id,
            money_account_id: this.money_account_id,
            pay_type: ORDER_PAY_TYPE.PAYOFF,
            warehouse_id: this.warehouse.id,
        }
        const res = await OrderAPI.createAnonymousOrders(params);
        if (res.Status) {
          
            return responseSuccess()
        } else {
            return responseError(res.Message);
        }

    }

    async createOrder(paynow: boolean = false) {
        try {
            if (this.is_anonymous) {
                let res = this.createOrderWithAnonymous(paynow)
                return res;
            }

            let params: IOrderCreate = new IOrderCreate();
            this.dataProduct.forEach(element => {
                let product = JSON.parse(element.product)
                let item = new ISaleOrderItem();
                if (product.children && product.children.length > 0) {
                    let resultProduct = product.children.find(x => x.sku === element.config?.sku);
                    item.id = resultProduct.id;
                    item.name = resultProduct.name;
                    item.sku = resultProduct.sku;
                } else {
                    item.id = product.id;
                    item.name = product.name;
                    item.sku = product.sku;
                }
                item.price = element.config?.price;
                item.qty_ordered = element.config?.qty;
                item.real_price = element.config?.price;

                item.discount = element.config?.discount;
                item.taxes = element.config?.taxes;
                params.sale_order_items.push(item);
            });
            params.order = {
                is_pos_order: true,
                lead_id: this.contact?.id,
                grand_total: params.sale_order_items.map(x => (Number(x.real_price) * Number(x.qty_ordered))).reduce((partialSum, a) => partialSum + a, 0),
                discount_amount: this.discount ? Number(this.discount) : 0,
                paynow: paynow,
                buyer_name: this.contact?.fullname,
                buyer_address: this.contact?.address,
                buyer_phone_number: this.contact?.phone_number,
                payment_method: this.paymentMethod.name,
                payment_method_id: this.paymentMethod.id,
                money_account_id: this.money_account_id,
                pay_type: ORDER_PAY_TYPE.PAYOFF,
                warehouse_id: this.warehouse.id,
            }

            const res = await OrderAPI.createOrder(params);
            if (res.Status) {
                // this.orderResponse = res.Data.data
                return responseSuccess();
            } else {
                return responseError(res.Message);
            }
        } catch (e) {
            return responseError('Có lỗi xảy ra. Vui lòng thử lại sau');
        }
    }


    get total_price() {
        return this.dataProduct.map(x => (Number(x.config?.qty) * Number(x.config?.price))).reduce((partialSum, a) => partialSum + a, 0);
    }

    get total_amount() {
        return this.dataProduct.map(x => (Number(x.config?.qty) * Number(x.config?.price) - Number(x.config?.discount || 0))).reduce((partialSum, a) => partialSum + a, 0);
    }
    get total_discount() {
        return this.dataProduct.map(x => (Number(x.config?.discount || 0))).reduce((partialSum, a) => partialSum + a, 0) + (this.discount ? Number(this.discount) : 0);
    }
    get totalTax() {
        return this.dataProduct.map(item => (item.config!.taxes!.map(x => x.rate * item.config?.price! / 100).reduce((partialSum, a) => partialSum + a, 0) * item.config?.qty!)).reduce((partialSum, a) => partialSum + a, 0)
    }
    get total_payment_price() {
        return this.total_amount - this.total_discount + this.totalTax;
    }


}
