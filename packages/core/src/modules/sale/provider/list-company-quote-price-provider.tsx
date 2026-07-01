import { ListDataProvider2 } from "../../../based";
import { CompanyAPI } from "../../../based/servers";

export class ListCompanyQuotePriceProvider extends ListDataProvider2<any, any, any> {

    constructor() {
        super()
    }

    async createInternal(c: any): Promise<any> {

    }

    async updateInternal(u: any): Promise<any> {

    }

    async deleteInternal(id: (string)[]): Promise<any> {

    }

    async fetchDetail(id: string): Promise<any> {

    }

    async fetchInternal(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await CompanyAPI.getCompanyDetailQuotePriceByContactPoint(filter?.idCompany, { page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }
}