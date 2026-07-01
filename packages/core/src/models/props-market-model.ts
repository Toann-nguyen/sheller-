import { makeObservable, observable } from "mobx";

export class PropsMarketModel {
    @observable id?: number;
    @observable name?: string;
    @observable price?: string;
    
    constructor() {
        makeObservable(this)
    }
}