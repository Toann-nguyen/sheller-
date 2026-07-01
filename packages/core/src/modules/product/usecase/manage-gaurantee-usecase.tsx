import { ProductAPI } from "../../../based/servers";

export class ManageGauranteeUsecase {
    constructor() {

    }
    async updateInternal(data: any, id: number): Promise<any> {
        const res = await ProductAPI.updateGaurantee(id, data)
        return res
    }

    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ProductAPI.getGauranteeList({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}