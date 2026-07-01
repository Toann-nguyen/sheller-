import { makeObservable, observable } from "mobx";

export class CountingUnitQuantityModel {
    @observable qty?: number = undefined;
    @observable qtyInput?: number = undefined;
    @observable counting_unit_id?: number = undefined;
    @observable counting_unit_name?: string = undefined;
    @observable price?: number = undefined;
    @observable tag_id: string[] = [];
    constructor() {
        makeObservable(this);
    }
}