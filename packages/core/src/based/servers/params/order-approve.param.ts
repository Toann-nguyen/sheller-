import { makeObservable, observable } from "mobx";

export class DataOrderApprove {
    @observable isApprove: number = 1;
    @observable isChangePrice: number = 1;
    @observable isModifyAddress: number = 1;
    @observable isModifyVatAdress: number = 1;

    constructor() {
        makeObservable(this);
    }
}