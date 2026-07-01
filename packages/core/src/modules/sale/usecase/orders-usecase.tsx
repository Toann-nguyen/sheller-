import { IOrder, IOrderDetailV3, OrderAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";

export class OrdersUseCase {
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

    async fetchIncomePlannMissing(filter: any, page: number, page_size: number = 5): Promise<{ count: number; offset: number; list: any; }> {
        const res = await OrderAPI.listOrdersMissingInComePlan({ page: page, page_size: page_size, ...filter })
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
    async fetchDetailInternal2(id: string | number): Promise<ResponseUseCase<IOrder>> {
        const res = await OrderAPI.detailOrders(id)
        let responeUC: ResponseUseCase<IOrder> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }
    async fetchDetailInternal3(id:  number): Promise<ResponseUseCase<IOrderDetailV3>> {
        const res = await OrderAPI.detailOrdersV3(id)
        let responeUC: ResponseUseCase<IOrderDetailV3> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }
}