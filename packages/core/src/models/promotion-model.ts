import { makeObservable, observable } from 'mobx';
import { ManageCustomerGroupModel } from './manage-customer-group-model';

export enum PROMOTION_TYPE {
    ALL = 0,
    DISCOUNT = 1,
    DONATE_PRODUCT = 2,
}
export enum METHOD_PROMOTION_TYPE {
    DISCOUNT_FOR_TOTAL = 1,
    DISCOUNT_FOR_PRODUCT = 2,
    DISCOUNT_FOR_QTY_PRODUCT = 3,
}
export enum METHOD_DONTAE_TYPE {
    DONATE_FOR_TOTAL = 1,
    DONATE_FOR_PRODUCT_BUY = 2,
}
export class DisscountForTotal {
    id?: number
    form?: number
    to?: number
    discount?: number
}
export class DisscountForProduct {
    id?: number
    minimum?: number
    limitted?: number
    discount?: number
    products?: string
}
export class OrderApplyModel {
    id?: number
    name?: string

}
export class CreatePromotionModel {
    @observable name?: string = undefined
    @observable code?: string = undefined
    @observable quantity?: number = 0
    @observable description?: string = undefined
    @observable type?: PROMOTION_TYPE = PROMOTION_TYPE.DISCOUNT
    @observable method_discount?: METHOD_PROMOTION_TYPE = undefined
    @observable method_donate?: METHOD_DONTAE_TYPE = undefined
    @observable order_apply?: OrderApplyModel[] = [];
    @observable store_apply?: OrderApplyModel[] = []
    @observable group_customer_apply?: ManageCustomerGroupModel[] = []
    @observable discount_total?: DisscountForTotal[] = [{ id: 1, form: 0, to: 0, discount: 0 }]
    @observable discount_product?: DisscountForProduct[] = [{ id: 1, products: undefined, minimum: 0, limitted: 0, discount: 0 }]
    constructor() {
        makeObservable(this)
    }
}