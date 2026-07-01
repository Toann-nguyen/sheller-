import { ContactAPI } from "../../../based/servers";
import { TypeAddressMeetup } from "../../../models";

export class MeetupUseCase {
    constructor() {

    }

    async process(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ContactAPI.getMeetupPlan({ page: page, page_size: page_size, ...filter })

        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }
    async fetchInternal(filter: any, page: number, page_size: number = 10, type: TypeAddressMeetup, lead_id?: number, customer_id?: number): Promise<{ count: number; offset: number; list: any; }> {
        if (type !== TypeAddressMeetup.COFFEE_RESTAURANT) {
            let res = await ContactAPI.listAddressMeetup(
                {
                    page: page,
                    page_size: page_size,
                    lead_id: lead_id == 0 ? null : lead_id,
                    customer_id: customer_id == 0 ? null : customer_id,
                    ...filter
                }
            );
            return {
                list: res.Data.data,
                count: res.Data.total,
                offset: 0
            }
        } else {
            let res = await ContactAPI.listAddressRestaurent({ page: page, page_size: page_size, ...filter })
            return {
                list: res.Data.data,
                count: res.Data.total,
                offset: 0
            }
        }

    }


}
