import { ContactAPI, ProductAPI } from "../../../based/servers";
import { ContactModel, ResponseUseCase } from "../../../models";
import { CreateContactProvider } from "../provider";

export class ContactUseCase {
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
    async fetchInternalSync(filter: any, page: number, page_size: number = 25, option): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ContactAPI.listContactSync({ page: page, page_size: page_size, ...filter }, option)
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

export class LevelContactUseCase {
    constructor(private sku: string) {

    }
    async process() {
        const res = await ProductAPI.levelWithProduct(this.sku)
        return res;
    }
}

export class HistoryLevelContactUseCase {
    constructor(private id: any, private sku: string) {

    }
    async process() {
        const res = await ContactAPI.historyLevelContact(this.id, this.sku)
        return res;
    }
}


export class CreateContactUseCase {
    constructor(private param: CreateContactProvider) {

    }
    async process() {
        const res = await ContactAPI.createContactFull(this.param)
        return res;
    }
}

export class UpdateContactUseCase {
    constructor(private param: CreateContactProvider) {

    }
    async process() {
        const res = await ContactAPI.updateContact(this.param.id!, this.param)
        return res;
    }
}

export class ContactListUseCase {
    constructor() {

    }
    async getList(filter?: any) {
        const res = await ContactAPI.listContact(filter)
        return res
    }
}

export class NoteContactUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25, id: number): Promise<{ count: number; offset: number; list: any; }> {
        const res = await ContactAPI.listNote({ page: page, page_size: page_size, ...filter }, id)
        return {
            list: res.Data.data,
            count: res.Data.total,
            offset: 0
        }
    }

}


