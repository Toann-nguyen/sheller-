import { IOrder, OrderAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";

export class WarehouseProcesingOrderUsecase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await OrderAPI.listOrders({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

    async fetchInternalV3(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await OrderAPI.listOrdersV3({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

    async fetchDetailInternal(id: string): Promise<ResponseUseCase<IOrder>> {
        const res = await OrderAPI.detailOrders(id)
        let responeUC: ResponseUseCase<IOrder> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }
}