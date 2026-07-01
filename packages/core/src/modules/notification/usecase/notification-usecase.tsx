import { NotificationAAPI } from "../../../based/servers";

export class NotificationUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await NotificationAAPI.getListNotification({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter !== undefined ? res.Data?.total_by_filter : res.Data.total,
            offset: 0
        }
    }
}