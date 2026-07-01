import { RealEstateAPI } from "../../../based/servers";
import { MiningApprosalModel, ResponseUseCase } from "../../../models";

export class PropsMiningApprosalUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await RealEstateAPI.getListMiningApprosal({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }

    async fetchDetailInternal(id: number, params): Promise<ResponseUseCase<MiningApprosalModel>> {
        const res = await RealEstateAPI.deleteMiningApprosal(id)
        let responeUC: ResponseUseCase<MiningApprosalModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }
}
