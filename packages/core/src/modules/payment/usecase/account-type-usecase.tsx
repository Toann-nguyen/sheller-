import { PaymentsAPI } from "../../../based/servers/api/payments.api";

export class AccountTypeUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await PaymentsAPI.listAccountType({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
    async deleteInternal(id: (number | string | undefined)[]): Promise<{ count: number; offset: number; list: any; }> {
        const res = await PaymentsAPI.deleteAccountType(id)
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

}