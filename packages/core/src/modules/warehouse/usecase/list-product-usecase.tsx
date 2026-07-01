import { ProductAPI } from "../../../based/servers";
import { SUPPLY_BY_CURRENT_VENDOR } from "../../../models";

export class ListProductUsecase {
    constructor() {

    }

    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ProductAPI.listProduct({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}

export class ListProductVendorUsecase {
    constructor() { }
    async fetchInternal(id: number, filter: any, page: number, page_size: number = 25, is_supply_by_current_vendor: SUPPLY_BY_CURRENT_VENDOR = SUPPLY_BY_CURRENT_VENDOR.SUPPLY_BY_CURRENT_VENDOR): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ProductAPI.listProductByVendor(id, { page: page, page_size: page_size, ...filter, is_supply_by_current_vendor })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}