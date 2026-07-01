import { makeObservable, observable } from "mobx";
import { IProduct, IProductPriceConfig } from "../based/servers";

export class ProductOrderModel {
    @observable id?: number;
    @observable product?: IProduct;
    @observable config?: IProductPriceConfig;
    constructor() {
        makeObservable(this)
    }
}
