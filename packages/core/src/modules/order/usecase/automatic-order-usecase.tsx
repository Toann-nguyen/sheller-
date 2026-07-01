import { ProductAPI } from "../../../based/servers";

export class AutomaticOrderUsecase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ProductAPI.getCountingUnitList({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter !== undefined ? res.Data?.total_by_filter : res.Data.total,
            offset: 0
        }
    }
    async deleteInternal(ids: Object): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ProductAPI.batchDeleteCountingUnit(ids)
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

}