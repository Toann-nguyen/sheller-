import { WarehouseAPI } from "../../../based/servers";

export class WarehousePackageUseCase {
    constructor() {

    }

    async fetcPackageh(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await WarehouseAPI.getPackageLists({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await WarehouseAPI.getPackingLists({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }

}



