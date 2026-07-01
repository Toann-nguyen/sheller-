import { RealEstateAPI } from "../../../based/servers";
import { ProjectSurveyModel, ResponseUseCase } from "../../../models";

export class ProjectSurveyUseCase {
    constructor() {

    }
    async fetchInternal(filter: any, page: number, page_size: number = 25): Promise<{ count: number; offset: number; list: any; }> {
        const res = await RealEstateAPI.getListProjectSurvey({ page: page, page_size: page_size, ...filter, include: 'project'})
        return {
            list: res.Data.data,
            count: res.Data.total_by_filter,
            offset: 0
        }
    }

    async fetchDetailInternal(id: number, params): Promise<ResponseUseCase<ProjectSurveyModel>> {
        const res = await RealEstateAPI.detailProjectSurvey(id, params)
        let responeUC: ResponseUseCase<ProjectSurveyModel> = {
            status: res.Status,
            data: res.Data.data,
            message: res.Message
        }
        return responeUC;
    }
}
