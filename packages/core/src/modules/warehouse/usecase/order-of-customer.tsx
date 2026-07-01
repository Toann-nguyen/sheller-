import { OrderAPI, WarehouseAPI } from "../../../based/servers";

export class OrderOfCustomerUsecase {
    constructor() {

    }
    async getOrderOfCustomerById(filter?: any) {
        let param = {
            // customer_id: id,
            include: "sales_order_items",
            ...filter
        }

        const res = await OrderAPI.getOrderOfCustomer(param)
        return res
    }


    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await WarehouseAPI.getInventoryImportLists({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

}