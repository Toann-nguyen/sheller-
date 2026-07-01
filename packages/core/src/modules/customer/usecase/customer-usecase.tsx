import { CustomerAPI } from "../../../based/servers";
import { CustomerModel, ResponseUseCase } from "../../../models";

export class CustomerUsecase {
    constructor() {

    }
    async process(id) {
        const res = await CustomerAPI.detailCustomer(id)
        return res;
    }
    async fetchDetailInternal(id: string): Promise<ResponseUseCase<CustomerModel>> {
        const res = await CustomerAPI.detailCustomer(id)
        let responeUC: ResponseUseCase<CustomerModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }
    async processList(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await CustomerAPI.listCustomer({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
    async processListSync(filter: any, page: number, page_size: number = 25, option): Promise<{ count: number; offset: number; list: any; }> {
        const res = await CustomerAPI.listCustomerSync({ page: page, page_size: page_size, ...filter }, option)
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

}
export class UpdateCustomerUseCase {
    constructor(private param: CustomerModel) {

    }
    async process() {
        const res = await CustomerAPI.updateCustomer(this.param.id!, this.param)
        return res;
    }
}

export class NoteCustomerUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25, id: number): Promise<{ count: number; offset: number; list: any; }> {
        const res = await CustomerAPI.listNote({ page: page, page_size: page_size, ...filter }, id)
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

}
