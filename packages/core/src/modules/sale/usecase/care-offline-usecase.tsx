import { ContactAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";

export class CareOfflineUseCase {
    constructor() {

    }
    async editCareOffline(id, params): Promise<ResponseUseCase<any>> {
        const res = await ContactAPI.editCareOffline(id, params)
        let responeUC: ResponseUseCase<any> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }

    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ContactAPI.listCareOffline({ page: page, page_size: page_size, ...filter })

        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}