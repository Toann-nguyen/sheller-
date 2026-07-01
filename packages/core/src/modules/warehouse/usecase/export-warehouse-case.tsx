import { WarehouseAPI } from "../../../based/servers";
import { ExportWarehouseModel, ResponseUseCase } from "../../../models";

export class ExportWareHouseUsecase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await WarehouseAPI.getInventoryExportLists({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }
    async fetchDetailInternal(id: string): Promise<ResponseUseCase<ExportWarehouseModel>> {
        const res = await WarehouseAPI.getDetailInventoryExportLists(id)
        let responeUC: ResponseUseCase<ExportWarehouseModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }

}

export class ExportWareHouseTransferUsecase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await WarehouseAPI.getExportBillTransfer({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }
}