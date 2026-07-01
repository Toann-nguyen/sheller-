import { WarehouseAPI } from "../../../based/servers";

export class ListProductInWarehousesUseCase {
    constructor() {

    }
    async process(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await WarehouseAPI.getProductInWarehouses({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

}



