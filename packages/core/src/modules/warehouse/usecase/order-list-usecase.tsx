import { OrderAPI } from "../../../based/servers";

export class OrderListUseCase {
    constructor() {

    }
    async fetchOrderByIds(ids: number[], shipWarehouse) {
        const res = await OrderAPI.listOrders({
            id: ids.join(","),
            include: "sales_order_items",
            is_skip_warehouse: shipWarehouse
        });
        if (res.Status) {
            return res.Data.data;
        } else
            return [];
    }


    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await OrderAPI.listOrders({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

}

