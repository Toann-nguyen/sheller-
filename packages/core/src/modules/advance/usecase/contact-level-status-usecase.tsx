import { AddvanceSettingAPI } from "../../../based/servers";

export class ContactLevelStatusUsecase {
    constructor() {

    }

    async fetchInternal(filter?: any, page?: number, page_size?: number): Promise<{ count: number; offset: number; list: any; }> {
        const res = await AddvanceSettingAPI.getListLevelSet({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}