import { WarehouseAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";

export class WarehouseApprovePackReqUseCase {
    constructor() {

    }
    async postDataApprovePackReq(params): Promise<ResponseUseCase<any>> {
        const res = await WarehouseAPI.postApprovePackReq(params)
        let responeUC: ResponseUseCase<any> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await WarehouseAPI.getApprovePackReq({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }
}