import { ContractAPI } from "../../../based/servers";

export class ContractsUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ContractAPI.getContractLists({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter ? res.Data.total_by_filter : 1000,
            offset: 0
        }
    }

}

