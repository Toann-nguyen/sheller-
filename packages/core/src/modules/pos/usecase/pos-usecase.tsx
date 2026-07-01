import { ContactAPI } from "../../../based/servers/api/contact.api";
import { ContactModel } from "../../../models/contact-model";
import { ResponseUseCase } from "../../../models/response-usecase-model";

export class PosUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ContactAPI.listContact({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

    async fetchDetailInternal(id: string): Promise<ResponseUseCase<ContactModel>> {
        const res = await ContactAPI.detailContact(id)
        let responeUC: ResponseUseCase<ContactModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }

    async updateInternal(id: number, param): Promise<ResponseUseCase<ContactModel>> {
        const res = await ContactAPI.updateContact(id, param)
        let responeUC: ResponseUseCase<ContactModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }
}