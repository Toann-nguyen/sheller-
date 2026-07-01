import { UserAPI } from "../../../based/servers";

export class ManageRoleUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await UserAPI.listRole({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count:res.Data.total_by_filter || res.Data.total,
            offset: 0
        }
    }
    async createInternal(data: any): Promise<any> {
        const res = await UserAPI.addRole(data)
        return res
    }
    async updateInternal(data: any, id: number): Promise<any> {
        const res = await UserAPI.updateRole(data, id)
        return res
    }
    async deleteInternal(id: number | string): Promise<{ count: number; offset: number; list: any; }> {
        const res = await UserAPI.deleteRole(id)
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

}



