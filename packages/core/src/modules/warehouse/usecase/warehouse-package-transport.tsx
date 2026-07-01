import { ShippingAPI } from "../../../based/servers";

export class WarehousePackageTransportUsecase {
    constructor() {

    }

    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ShippingAPI.listShippingProcess({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }

}



