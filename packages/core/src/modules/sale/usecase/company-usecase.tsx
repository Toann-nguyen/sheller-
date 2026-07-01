import { CompanyAPI } from "../../../based/servers";
import { CompanyModel, ResponseUseCase } from "../../../models";

export class CompanyUseCase {
    constructor() {

    }

    async fetchInternal(filter: any, page: number, page_size: number = 10): Promise<{ count: number; offset: number; list: any; }> {
        let res = await CompanyAPI.getCompany({ page: page, page_size: page_size, ...filter })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter || res.Data?.total,
            offset: 0
        }
    }

    async updateInternal(id: number, param): Promise<ResponseUseCase<CompanyModel>> {
        let res = await CompanyAPI.updateCompany(id, param)
        let responseUC: ResponseUseCase<CompanyModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responseUC;
    }

    async deleteInternal(id: number): Promise<ResponseUseCase<CompanyModel>> {
        let res = await CompanyAPI.deleteCompany(id)
        let responseUC: ResponseUseCase<CompanyModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responseUC;
    }

    async fetchCompanyDetailOrderInternal(object_type, object_id, page: number, page_size: number = 10): Promise<{ count: number; offset: number; list: any; }> {
        let res = await CompanyAPI.getCompanyDetailOrders({ object_type, object_id, page: page, page_size: page_size, })
        return {
            list: res.Data.data,
            count: res.Data?.total_by_filter || res.Data?.total,
            offset: 0
        }
    }

}
