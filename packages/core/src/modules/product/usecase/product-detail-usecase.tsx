import { ProductAPI } from "../../../based/servers";

export class ProductDetailUsecase {
    constructor() {

    }
    async getListWarehouseHistory(filter: any, page: number, page_size: number): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await ProductAPI.getWarehouseHistory({ ...filter, page: page, page_size: page_size, })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter !== undefined ? res.Data?.total_by_filter : res.Data.total,
            offset: 0
        }
    }

}