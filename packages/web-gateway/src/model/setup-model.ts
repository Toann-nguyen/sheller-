import { makeObservable, observable } from "mobx";


export class DeviseType {
    name?: string;
    url?: string;
    is_checked?: boolean;
}

export class DataSetupModel {
    @observable id: any;
    @observable listProducts: any[] = [];
    @observable domain?: string = undefined;
    @observable listDevise?: DeviseType[] = [];

    constructor() {
        makeObservable(this);
    }
}