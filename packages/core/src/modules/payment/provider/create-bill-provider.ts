import { makeObservable, observable } from "mobx";
import moment from "moment";
import { OrderAPI } from "../../../based/servers";
import { BillModel, TypeCreateBill } from "../../../models";

export class CreateBillProvider {
    @observable orderDetail: any;
    @observable type: TypeCreateBill = TypeCreateBill.SINGLE
    @observable bills: BillModel[] = [];
    @observable bill: BillModel = new BillModel();
    @observable totalMultiBill: number = 2;
    @observable resBills: any = [];
    constructor() {
        makeObservable(this)
    }

    onValidate() {
        // if (!this.orders) {
        //     Alert.alert('Thông báo', 'Vui lòng chọn đơn hàng');
        //     return false;
        // }
        // if (this.amount === 0) {
        //     Alert.alert('Thông báo', 'Nhập số tiền thu lần này');
        //     return false;
        // }
        // if (!this.payment_method_id) {
        //     Alert.alert('Thông báo', 'Vui lòng chọn tài khoản thanh toán');
        //     return false;
        // }
        // if (!this.money_account_id) {
        //     Alert.alert('Thông báo', 'Vui lòng chọn tài khoản thanh toán');
        //     return false;
        // }
        return true;
    }

    async onSubmit() {
        // if (!this.onValidate()) return false;
        let param: any = {
            bills: []
        }
        if (this.type === TypeCreateBill.SINGLE) {
            let bills = [
                {
                    amount: this.bill.amount,
                    title: this.bill.note,
                    payment_date: moment(this.bill.payment_date).format('YYYY-MM-DD'),
                }
            ]
            param.bills = bills;
        } else {
            let bills = this.bills.map(item => {
                return {
                    amount: item.amount,
                    title: item.note,
                    payment_date: moment(item.payment_date).format('YYYY-MM-DD'),
                }
            })
            param.bills = bills;
        }

        const res = await OrderAPI.createBills(this.orderDetail.id, param);
        console.log('res1111', res)
        if (res.Status) {
            this.resBills = res.Data.data;
            this.clear();
            return res.Data.data;
        }
        return undefined
    }

    clear() {
        this.bill = new BillModel();
        this.bills = [];
        this.type = TypeCreateBill.SINGLE;
        this.orderDetail = undefined;
        this.totalMultiBill = 2;
    }
}
