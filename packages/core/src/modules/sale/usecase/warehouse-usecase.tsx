import { OWarehouseAPI } from "../../../based/servers/api/owarehouse.api";
import { WarehouseModel, WarehouseModelCreate } from "../../../models";

export class WarehouseUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 1000): Promise<{ count: number; offset: number; list: WarehouseModel[]; }> {
        const res = await OWarehouseAPI.getWarehouses(page, page_size)
        return {
            list: res.Data.data,
            count: res.Data?.total || res.Data.total_by_filter,
            offset: 0
        }
    }
    async createInternal(param: WarehouseModelCreate) {
        const res = await OWarehouseAPI.addWarehouse(param)
        return res
    }
}
