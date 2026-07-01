import { CompanyAPI } from "../../../based/servers";

export class CompanyDetailUseCase {
    constructor() {

    }

    async fetchOrderInternal(filter: any, page: number, page_size: number = 10): Promise<{ count: number; offset: number; list: any; }> {
        let res = await CompanyAPI.getCompanyDetailOrders({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter || res.Data?.total,
            offset: 0
        }
    }

    async fetchContractInternal(filter: any, page: number, page_size: number = 10, object_type: number, object_id: number): Promise<{ count: number; offset: number; list: any; }> {
        let res = await CompanyAPI.getCompanyDetailContracts({ page: page, page_size: page_size, object_type: object_type, object_id: object_id, ...filter })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter || res.Data?.total,
            offset: 0
        }
    }

    async fetchQuotePriceInternal(filter: any, page: number, page_size: number = 10, object_type: number, object_id: number): Promise<{ count: number; offset: number; list: any; }> {
        let res = await CompanyAPI.getCompanyDetailQuotePrice({ page: page, page_size: page_size, object_type: object_type, object_id: object_id, ...filter })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter || res.Data?.total,
            offset: 0
        }
    }

    async fetchTransactionInternal(filter: any, page: number, page_size: number = 10, object_type: number, object_id: number): Promise<{ count: number; offset: number; list: any; }> {
        let res = await CompanyAPI.getCompanyDetailTransaction({ page: page, page_size: page_size, object_type: object_type, object_id: object_id, ...filter })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter || res.Data?.total,
            offset: 0
        }
    }


    async fetchContactPointInternal(filter: any, page: number, page_size: number = 10, object_type: number, object_id: number): Promise<{ count: number; offset: number; list: any; }> {
        let res = await CompanyAPI.getCompanyDetailContactPoints({ page: page, page_size: page_size, object_type: object_type, object_id: object_id, ...filter })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter || res.Data?.total,
            offset: 0
        }
    }


}
