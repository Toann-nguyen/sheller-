import { makeObservable, observable } from "mobx";

export class ChildrenProductModel {
    id?: string;
    name?: string
    sku?: string;
    logo?: string;
    image_ids?: number[];
    price_settings?: any[];

}


export class DetailUpgradeProductModel {
    @observable id?: number = undefined
    @observable name?: string = undefined
    @observable image_ids?: number[] = []
    @observable children?: ChildrenProductModel[] = [];
    @observable description?: string = undefined
    @observable logo?: string = undefined


    constructor() {
        makeObservable(this)
    }

}