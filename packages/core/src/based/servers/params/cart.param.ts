import { makeObservable, observable } from "mobx";
import { ICountingUnit, IProduct } from "./product.param";
export interface IAddProductCartCustomer {
    customer_id?: number;
    products: IProductCart[];
}
export interface IAddProductCart {
    customer_id?: number;
    lead_id?: number;
    products: IProductCart[];
}

export interface ICountingUnitProduct {
    quantity?: number;
    counting_unit_id?: number;
    counting_unit_name?: string;
    price?: number;
}

export interface IProductCart {
    product_id: number;
    product_name: string;
    sku: string;
    barcode?: string;
    image_ids?: number[];
    qty?: ICountingUnitProduct[];
    child_id: number;
    super_attributes: number[];
    counting_units?: ICountingUnit[];
    customer_group_id?: number;
}

export class ICart {
    @observable id?: number = undefined
    @observable lead_id?: number = undefined
    @observable customer_id?: number = undefined
    @observable name?: string = undefined
    @observable items_count?: number = undefined
    @observable items_qty?: number = undefined
    @observable items: IItemCart[] = [];

    constructor() {
        makeObservable(this);
    }
}

export interface IItemCart {
    id: number;
    product_name: string;
    product_id: number;
    sku: string;
    barcode: string;
    image_ids?: number[];
    product?: IProduct;
    super_attributes?: number[];
    customer_group_id: number;
    child_id?: number;
    qty: IQuantityItemCart[];
}

export interface IQuantityItemCart {
    quantity?: number;
    price?: number;
    counting_unit_id?: number;
    counting_unit_name?: string;
}


export class QuantityItemCart implements IQuantityItemCart {
    @observable quantity?: number = undefined;
    @observable price?: number = undefined;
    @observable counting_unit_id?: number = undefined;
    @observable counting_unit_name?: string = undefined;
    constructor() {
        makeObservable(this);
    }
}
