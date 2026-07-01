import { ContactAPI } from "../../../based/servers";

export class MeetupRestaurantUsecase {
    constructor() {

    }
    async processList(filter: any, page: number, page_size: 15): Promise<{ count: number; offset: number; list: any[]; }> {
        const res = await ContactAPI.listMeetupRestaurant({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
}
