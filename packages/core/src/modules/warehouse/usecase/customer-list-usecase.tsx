import { CustomerAPI } from "../../../based/servers";

export class CustomerListUseCase {
    constructor() {

    }
    async getCustomerList(filter?: any) {
        const res = await CustomerAPI.listCustomer(filter)
        return res
    }
}

