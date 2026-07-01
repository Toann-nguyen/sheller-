import { ProductQuoteAPI } from "../../../based/servers";
import { WarehouseModel } from "../../../models";

export class ProductPriceQuoteUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 1000): Promise<{ count: number; offset: number; list: WarehouseModel[]; }> {
        const res = await ProductQuoteAPI.listProductQuote({ page, page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data?.total || res.Data.total_by_filter,
            offset: 0
        }
    }
}
