import { ShippingAPI } from "../../../based/servers";

export class ShippingOverviewUsecase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ShippingAPI.getShippingOverviewData({ ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}



