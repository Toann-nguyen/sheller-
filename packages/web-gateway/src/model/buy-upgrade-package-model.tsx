import { makeObservable, observable } from "mobx";

export class BuyUpgradePackageModel {
    @observable id?: number = undefined
    @observable data?: any = undefined
    @observable packaged?: any = undefined
    @observable duration?: number = 6
    @observable pricer_voucher?: number = 0
    @observable price_vat?: number = 0

    constructor() {
        makeObservable(this)
    }

    get total_money() {
        let sum = 0;
        sum = Number(this.duration) * Number(this.packaged ? this.packaged.price_settings[0].price : 1)
        return sum
    }

}