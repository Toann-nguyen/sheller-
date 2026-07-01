import { makeObservable, observable } from "mobx";
import { IOrder, IOrderDeposit, ISaleOrderItem, OrderAPI } from "../../../based/servers";
import { ContactModel } from "../../../models";

export class CreateOrderProvider {
    @observable detail!: ContactModel;
    @observable order: IOrder = new IOrder();
    @observable order_deposit: IOrderDeposit = new IOrderDeposit()
    @observable sale_order_items: ISaleOrderItem[] = [];
    @observable lead_level_id?: number;
    @observable ship_later?: boolean;
    @observable typeCustomer: number = 0;
    @observable step: number = 1;
    @observable shipping_is_buyer: boolean = true;

    @observable deposit_config = {
        total: 1,
    }

    constructor() {
        makeObservable(this)
    }

    onSaveStep1() {
        this.order.lead_id = this.detail.id;
        const total_price = this.sale_order_items.map(x => (Number(x.real_price) * Number(x.qty_ordered))).reduce((partialSum, a) => partialSum + a, 0);
        this.order.grand_total = total_price;
        this.order.buyer_name = this.detail.fullname;
        this.order.buyer_email = this.detail.email;
        this.order.buyer_phone_number = this.detail.phone_number;
        this.order.buyer_address = this.detail.address;

        if (!this.order.shipping_to_name)
            this.order.shipping_to_name = this.detail.fullname;
        if (!this.order.shipping_to_phone_number)
            this.order.shipping_to_phone_number = this.detail.phone_number;
        if (!this.order.shipping_to_email)
            this.order.shipping_to_email = this.detail.email;
        if (!this.order.shipping_to_address)
            this.order.shipping_to_address = this.detail.address;
        return true;
    }

    async onSubmit() {
        const res = await OrderAPI.createOrder(this)

    }
    onNextStep() {
        if (this.step === 1) {
            let check = this.onSaveStep1();
            if (!check) return false;
        }
        if (this.step === 3) {
            this.onSubmit()
            return true;
        }
        this.step += 1;
        return true;
    }

    onPrev() {
        this.step -= 1;
    }

    autoCreateDeposit() {

    }
}
