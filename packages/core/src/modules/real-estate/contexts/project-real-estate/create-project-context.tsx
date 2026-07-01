import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { generateCodeFromApiResponse } from "../../../../based/common";
import { PROJECT_COMPANY_SPONSOR_TYPE, PROJECT_REAL_ESTATE_STATUS, RealEstateAPI, SystemAPI } from "../../../../based/servers";
import { CreateProjectDetailRealEstateModel, CreateProjectRealEstateModel, ProjectRealEstateModel, PropProjectCategoriesModel, ResponseUseCase } from "../../../../models";
import { useManagementProjectRealEstateContext } from "./management-project-context";

export type CreateProjectRealEstateContextType = {
    data: ProjectRealEstateModel;
    setData: (value: ProjectRealEstateModel) => void;
    onClear: () => void
    onCreate: () => Promise<ResponseUseCase<any>>;
    onUpdate: () => Promise<ResponseUseCase<any>>;
    onValidate: () => Promise<any>;
    typeAddSponsor: PROJECT_COMPANY_SPONSOR_TYPE;
    setTypeAddSponsor: (value: PROJECT_COMPANY_SPONSOR_TYPE) => void;
    dataCategories: PropProjectCategoriesModel[];

}
export const CreateProjectRealEstateContext = React.createContext<CreateProjectRealEstateContextType>({
    data: new ProjectRealEstateModel(),
    setData: (value: ProjectRealEstateModel) => { throw "" },
    onClear: () => { },
    onCreate: () => new Promise(() => { }),
    onUpdate: () => new Promise(() => { }),
    onValidate: () => new Promise(() => { }),
    typeAddSponsor: PROJECT_COMPANY_SPONSOR_TYPE.INVESTOR,
    setTypeAddSponsor: (value: PROJECT_COMPANY_SPONSOR_TYPE) => { throw "" },
    dataCategories: []

});
export function useCreateProjectRealEstateContext(): CreateProjectRealEstateContextType {
    return useContext(CreateProjectRealEstateContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateProjectRealEstateProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateProjectRealEstateContext()

    return <CreateProjectRealEstateContext.Provider value={zoomUsValue}>{children}</CreateProjectRealEstateContext.Provider>
})

const useProviderCreateProjectRealEstateContext = (): CreateProjectRealEstateContextType => {
    const { isCreateOrUpdate } = useManagementProjectRealEstateContext()
    const [data, setData] = useState<ProjectRealEstateModel>(new ProjectRealEstateModel())
    const [typeAddSponsor, setTypeAddSponsor] = useState<PROJECT_COMPANY_SPONSOR_TYPE>(PROJECT_COMPANY_SPONSOR_TYPE.INVESTOR)
    const [dataCategories, setDataCategories] = useState<PropProjectCategoriesModel[]>([])

    const getCodeSurveyPlan = async () => {
        let param = {
            "type": "KHKS",
            "group_by": "date"
        }
        let res = await SystemAPI.getCodeByType(param)
        if (res.Status) {
            let code = generateCodeFromApiResponse(res.Data.data)
            return code
        }
        return undefined;
    }

    const onClear = () => {
        setData(new ProjectRealEstateModel())
    }

    const onValidate = async () => {
        let isValid = true;
        data.err_name = undefined

        if (data.name == undefined || data.name == null || data.name == "") {
            isValid = false
            data.err_name = "please_enter_project_name"
        }
        return isValid
    }

    const onCreate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        // const getListIdImages = () => {
        //     let arr = data?.image_ids?.filter(item => item?.id)
        //     return arr?.map((it) => it.id as number)
        // }
        let params: CreateProjectRealEstateModel = {
            category_ids: data.category_ids || [],
            name: data?.name,
            description: data?.description,
            province: data?.province,
            province_gso_id: data?.province_gso_id,
            district: data?.district,
            district_gso_id: data?.district_gso_id,
            ward: data?.ward,
            ward_gso_id: data?.ward_gso_id,
            address: data?.address,
            image_ids: data?.image_ids,
            rental_purpose: data?.rental_purpose || [],
            investors: data?.investors?.map(item => (item.id) as number),
            development_units: data?.development_units?.map(item => (item.id) as number),
            status: data?.status || PROJECT_REAL_ESTATE_STATUS.NEW,
        }
        let resApi = await RealEstateAPI.postProject(params)
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data
            res.message = resApi.Message
        } else {
            res.status = false
            res.data = resApi.Data
            res.message = resApi.Message
        }
        return res
    }
    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params: CreateProjectDetailRealEstateModel = {
            category_ids: data?.category_ids,
            name: data?.name,
            description: data?.description,
            province: data?.province,
            province_gso_id: data?.province_gso_id,
            district: data?.district,
            district_gso_id: data?.district_gso_id,
            ward: data?.ward,
            ward_gso_id: data?.ward_gso_id,
            address: data?.address,
            image_ids: data?.image_ids,
            rental_purpose: data?.rental_purpose || [],
            distribution_units: data?.distribution_units?.map(item => (item.id) as number),
            status: data?.status || PROJECT_REAL_ESTATE_STATUS.NEW,
            project_managers: data?.project_managers?.map(item => (item.id) as number),
            project_clues: data?.project_clues?.map(item => {
                return {
                    lead_id: Number(item.lead_id),
                    customer_id: Number(item.customer_id),
                    project_role_type: item.project_role_type
                }
            }),
            purpose_wishes: data?.purpose_wishes,
            note_wishes: data?.note_wishes,
            survey_plan: {
                ...data?.survey_plan,
                code: await getCodeSurveyPlan(),
                address: data?.address,
                province: data?.province,
                district: data?.district,
                ward: data?.ward,
                province_gso_id: data?.province_gso_id,
                district_gso_id: data?.district_gso_id,
                ward_gso_id: data?.ward_gso_id,
            },
            financial_supports: data?.financial_supports?.map(item => Number(item?.id)), // Đơn vị bảo trợ tài chính
            contractors: data?.contractors?.map(item => Number(item?.id)),// Nhà thầu thi công
            supervision_consulting_units: data?.supervision_consulting_units?.map(item => Number(item?.id)), // Đơn vị tư vấn giám sát
            planning_consultings: data?.planning_consultings.map(item => Number(item?.id)), // Tư vấn quy hoạch
            construction_designs: data?.construction_designs.map(item => Number(item?.id)),// Thiết kế công trình
            landscape_designs: data?.landscape_designs.map(item => Number(item?.id)),//Thiết kế cảnh quan
            distribution_managements: data?.distribution_managements.map(item => Number(item?.id)),// Quản lý phân phối
            building_managements: data?.building_managements.map(item => Number(item?.id)),// Đơn vị quản lý dự án
            investors: data?.investors?.map(item => (item.id) as number),
            development_units: data?.development_units?.map(item => (item.id) as number),
            // property_id: data?.property_project?.id, // Tài sản thuộc công ty
        }

        let idProject = data.id;
        let resApi = await RealEstateAPI.updateProject(idProject!, params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    return {
        data: data,
        setData: setData,
        onClear: onClear,
        onCreate: onCreate,
        onUpdate: onUpdate,
        onValidate: onValidate,
        typeAddSponsor: typeAddSponsor,
        setTypeAddSponsor: setTypeAddSponsor,
        dataCategories: dataCategories,
    }
}