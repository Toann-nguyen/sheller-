import { makeObservable, observable } from "mobx";
import { OrderAPI } from "../../../based/servers";
export class CreatePaymentOrderProvider {
    @observable orders: any;
    @observable amount: number = 0;
    @observable payment_method_id!: number;
    @observable money_account_id?: number;
    @observable status: number = 2

    constructor() {
        makeObservable(this)
    }

    async onSubmit() {
        let param = {
            "order_id": this.orders.id,
            "amount": this.amount,
            "payment_method_id": this.payment_method_id,
            "money_account_id": this.money_account_id,
            "status": this.status
        }
        const res = await OrderAPI.createPaymentOrder(param)
        if (res.Status)
            return true;
        return false
    }
}
