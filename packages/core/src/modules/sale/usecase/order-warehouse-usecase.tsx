import { IOrder, OrderAPI, WarehouseAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";

export class OrdersUseWareHouseCase {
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

    async fetchInternalOrderV3(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await OrderAPI.listOrdersV3({ page: page, page_size: page_size, ...filter })

        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
    
    async fetchInternalJoinWarehouse(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await OrderAPI.listOrders({ page: page, page_size: page_size, ...filter })
        let assign_to_warehouse_id = res.Data.data.filter(item => item.assign_to_warehouse_id && item.assign_to_warehouse_id != null).map(x => x.assign_to_warehouse_id);
        let listWareHouseId: any = [];
        for (var i = 0; i < assign_to_warehouse_id.length; i++) {
            if (listWareHouseId.indexOf(assign_to_warehouse_id[i]) === -1) {
                listWareHouseId.push(assign_to_warehouse_id[i]);
            }
        }
        let wareHouseData = await WarehouseAPI.getWarehouses({ id: listWareHouseId })
        let listWareHouse = wareHouseData.Data.data

        let listDataMap = res.Data.data.map(v => {
            let warehouse_info: any
            for (var i = 0; i < listWareHouse.length; i++) {
                if (v.assign_to_warehouse_id == listWareHouse[i].id) {
                    warehouse_info = listWareHouse[i]
                }
            }
            return { ...v, warehouse_info: v.assign_to_warehouse_id ? warehouse_info : null }
        })

        return {
            list: listDataMap,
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