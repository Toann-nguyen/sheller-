import moment from "moment";
import { AccountingAPI, IBill, OrderAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";

export class BillsUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await AccountingAPI.listBills({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }

    async fetchTempRecieptBill(filter: any, page: number, page_size: number = 5): Promise<{ count: number; offset: number; list: any; }> {
        const res = await AccountingAPI.listTempBill({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }

    async fetchDetailInternal(id: string): Promise<ResponseUseCase<IBill>> {
        const res = await AccountingAPI.detailBill(id)
        let responeUC: ResponseUseCase<IBill> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }
}

export class BillsSingleBillUseCase {
    constructor(private bill: IBill, private paymentMethod, private money_account_id, private amount: number) {

    }
    process = async () => {
        let param = {
            id: this.bill.id,
            payment_method_id: this.paymentMethod.id,
            money_account_id: this.money_account_id,
            payment_date_by_sale: moment().format('YYYY-MM-DD'),
            status: 2,
            real_amount: this.amount,
        }
        return await OrderAPI.updateBills(param);
    }
}

export class PaymentMultiBillsUseCase {
    constructor(private bills: IBill[], private paymentMethod, private money_account_id) {

    }
    process = async () => {
        for (let i = 0; i < this.bills.length; i++) {
            let param = {
                id: this.bills[i].id,
                payment_method_id: this.paymentMethod.id,
                money_account_id: this.money_account_id,
                payment_date: moment().format('YYYY-MM-DD'),
                status: 2,
                real_amount: this.bills[i].amount
            }
            await OrderAPI.updateBills(param);
        }
    }
}


export class RejectBillUseCase {
    constructor(private id: number) {

    }
    process = async () => {
        let param = {
            id: this.id,
            status: 3
        }
        let res = await OrderAPI.updateBills(param)
        return res;
    }
}

