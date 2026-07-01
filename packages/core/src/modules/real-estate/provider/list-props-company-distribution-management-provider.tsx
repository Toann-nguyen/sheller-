import { ListDataProvider2 } from "../../../based/providers/data-provider2";
import { RealEstateAPI } from "../../../based/servers";


export class ListPropsCompanyDistributionManagementProvider extends ListDataProvider2<any, any, any> {

    constructor() {
        super();
    }

    async createInternal(c: any): Promise<any> {
       
    }

    async updateInternal(u: any): Promise<any> {
        
    }

    async deleteInternal(id: (string)[]): Promise<boolean> {
        return true;
    }
    async fetchDetail(id: string): Promise<any> {
        
    }

    async fetchInternal(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await RealEstateAPI.getPropCompanyDistributionManagement({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }
}