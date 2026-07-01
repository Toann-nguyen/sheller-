import { KPI_API } from "../../../based/servers/api/kpi.api";

export class KPIUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await KPI_API.getAllocateKPIForSale({ page: page, page_size: page_size, ...filter })

        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}

export class OptionKPIUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await KPI_API.getKPIs({ page: page, page_size: page_size, ...filter })

        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}


export class GroupKPIUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await KPI_API.getGroupKPIs({ page: page, page_size: page_size, ...filter })

        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}