import { makeObservable, observable } from "mobx";
import { ICountingUnit } from "../based/servers";
import { CountingUnitQuantityModel } from "./counting-unit-model";

export class IngredientProductModel {
    @observable product_id?: number = undefined;
    @observable product_name?: string = undefined;
    @observable product_image_ids?: number[] = [];
    @observable product_sku?: string = undefined;
    @observable product_barcode?: string = undefined;
    @observable expected_qty?: CountingUnitQuantityModel[] = []
    @observable real_qty?: CountingUnitQuantityModel[] = []
    @observable quality?: string = undefined
    @observable quantity: CountingUnitQuantityModel[] = [];
    @observable counting_units: ICountingUnit[] = [];
    @observable created_at?: string = undefined;

    // some extend fields using in warehoúe
    @observable quantityChildUnit?: any = {}
    constructor() {
        makeObservable(this);
    }
}