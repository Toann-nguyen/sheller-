import { SystemAPI } from "../../../based/servers";

export class CoreAdministrativeUnitUseCase {
    constructor() {

    }

    async fetchProvince(filter?: any, page?: number, page_size?: number): Promise<{ count: number; offset: number; list: any; }> {
        const res = await SystemAPI.provinces({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
    async fetchDistrict(filter?: any, page?: number, page_size?: number): Promise<{ count: number; offset: number; list: any; }> {
        const res = await SystemAPI.listDistricts({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
    async fetchWard(filter?: any, page?: number, page_size?: number): Promise<{ count: number; offset: number; list: any; }> {
        const res = await SystemAPI.listWards({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}