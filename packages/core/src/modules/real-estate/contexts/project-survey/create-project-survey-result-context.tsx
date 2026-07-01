import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { generateCodeFromApiResponse } from "../../../../based/common";
import { PROJECT_SURVEY_RESULT_DRAFT, PROJECT_SURVEY_RESULT_TYPE, PROJECT_SURVEY_STATUS, RealEstateAPI, SystemAPI, TAKE_PROJECT_SURVEY_STEP } from "../../../../based/servers";
import { CreateProjectSurveyResultModel, ProjectSurveyResultModel, PropsFloorMapModel, ResponseUseCase } from "../../../../models";
import { useManagementProjectSurveyContext } from "../management-project-survey-context";

export type CreateProjectSurveyResultContextType = {
    data: ProjectSurveyResultModel;
    setData: (value: ProjectSurveyResultModel) => void;
    onClear: () => void
    onCreate: () => Promise<ResponseUseCase<any>>;
    onUpdate: () => Promise<ResponseUseCase<any>>;
    step: TAKE_PROJECT_SURVEY_STEP;
    setStep: (value: TAKE_PROJECT_SURVEY_STEP) => void;
    dataFloorMap: PropsFloorMapModel;
    onCreateRooms: (idSurvey, data) => Promise<ResponseUseCase<any>>;
    getPropRoomClasses: () => Promise<any[]>;
    getPropRoomTypes: () => Promise<any[]>;
}
export const CreateProjectSurveyResultContext = React.createContext<CreateProjectSurveyResultContextType>({
    data: new ProjectSurveyResultModel(),
    setData: (value: ProjectSurveyResultModel) => { throw "" },
    onClear: () => { },
    onCreate: () => new Promise(() => { }),
    onUpdate: () => new Promise(() => { }),
    step: TAKE_PROJECT_SURVEY_STEP.PROJECT_INFORMATION,
    setStep: (value: TAKE_PROJECT_SURVEY_STEP) => { },
    dataFloorMap: new PropsFloorMapModel(),
    onCreateRooms: (idSurvey, data) => new Promise(() => { }),
    getPropRoomClasses: () => new Promise(() => []),
    getPropRoomTypes: () => new Promise(() => [])
});
export function useCreateProjectSurveyResultContext(): CreateProjectSurveyResultContextType {
    return useContext(CreateProjectSurveyResultContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateProjectSurveyResultProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateProjectSurveyResultContext()

    return <CreateProjectSurveyResultContext.Provider value={zoomUsValue}>{children}</CreateProjectSurveyResultContext.Provider>
})

const useProviderCreateProjectSurveyResultContext = (): CreateProjectSurveyResultContextType => {
    const [step, setStep] = useState<TAKE_PROJECT_SURVEY_STEP>(TAKE_PROJECT_SURVEY_STEP.PROJECT_INFORMATION)
    const { filter, itemUpdate, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementProjectSurveyContext()
    const [data, setData] = useState<ProjectSurveyResultModel>(new ProjectSurveyResultModel())
    const [dataFloorMap, setDataFloorMap] = useState<PropsFloorMapModel>(new PropsFloorMapModel());

    const onClear = () => {
        setItemUpdate(undefined)
        setData(new ProjectSurveyResultModel())
        setDataFloorMap(new PropsFloorMapModel())
    }


    useEffect(() => {
        if (data.type === PROJECT_SURVEY_RESULT_TYPE.OUT_PLAN) {
            getCodeByType()
        }
    }, [data.type, isCreateOrUpdate])

    const getCodeByType = async () => {
        let param = {
            "type": "KHKS",
            "group_by": "date"
        }
        let res = await SystemAPI.getCodeByType(param)
        if (res.Status) {
            let code = generateCodeFromApiResponse(res.Data.data)
            data.code = code
        }
        return res
    }

    const initData = (dataApi) => {
        const newData = new ProjectSurveyResultModel();
        Object.assign(data, { ...newData, ...dataApi })
    }

    const getPropRoomTypes = async () => {
        let resApi = await RealEstateAPI.getPropRoomTypes({ is_get_all: 1 })
        if (resApi.Status) {
            return resApi?.Data?.data;
        }
        return []
    }

    const getPropRoomClasses = async () => {
        let resApi = await RealEstateAPI.getPropRoomClasses({ is_get_all: 1 })
        if (resApi.Status) {
            return resApi?.Data?.data;
        }
        return []
    }

    useEffect(() => {
        if (itemUpdate?.id) {
            data.project_id = itemUpdate.project_id
            data.code = itemUpdate.code
            data.survey_plan_id = itemUpdate.id
        }
    }, [itemUpdate])

    const renderDraftFinalByStatus = (data: ProjectSurveyResultModel) => {
        if (data.status === PROJECT_SURVEY_STATUS.REFUSE ||
            data.status === PROJECT_SURVEY_STATUS.RENEW ||
            data.status === PROJECT_SURVEY_STATUS.INACCESSIBLE ||
            data.status === PROJECT_SURVEY_STATUS.OTHER) {
            return PROJECT_SURVEY_RESULT_DRAFT.FINAL
        }
        return PROJECT_SURVEY_RESULT_DRAFT.DRAFT
    }

    //Thêm mới Thực hiện khảo sát (step1)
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
        let params: CreateProjectSurveyResultModel = {
            code: data?.code,
            project_id: data?.project_id,
            type: data.type, //1. Trong kế hoạch 2. Ngoài kế hoạch
            survey_plan_id: data?.survey_plan_id,
            survey_date: data?.survey_date,
            survey_expected_date: data?.survey_expected_date,
            status: data.status,
            note: data.note,
            reason: data.reason,
            survey_performer_infors: data.survey_performer_infors,
            survey_support_infors: data.survey_support_infors,
            wishes_purpose: data.wishes_purpose,
            rental_purpose: data.rental_purpose,
            is_draft: renderDraftFinalByStatus(data)
        }

        console.log("DATA PARAMS: ", params)
        let resApi = await RealEstateAPI.postProjectSurveyResult(params)
        if (resApi.Status) {
            initData({ ...params, id: resApi?.Data?.data?.id })
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    const getDataStep2 = (data) => {
        return {
            category_ids: data.category_ids,
            has_multiple_zone: data.has_multiple_zone,
            map: data.map,
            structure: data.structure,
        }
    }

    const getDataStep3 = (data) => {
        return {
            ultilities: data.ultilities,
            restrictions: data.restrictions,
            services: data.services,
        }
    }

    const convertArrObjectToArrId = (arr) => {
        return arr.map(item => item.id)
    }

    const getDataStep4 = (data) => {
        return {
            detail: {
                investors: convertArrObjectToArrId(data.detail.investor),
                distribution_units: convertArrObjectToArrId(data.detail.distribution_units),
                development_units: convertArrObjectToArrId(data.detail.development_units),
                financial_sponsors: convertArrObjectToArrId(data.detail.financial_sponsors),
                contractors: convertArrObjectToArrId(data.detail.contractors),
                supervision_consultings: convertArrObjectToArrId(data.detail.supervision_consultings),
                planning_consultings: convertArrObjectToArrId(data.detail.planning_consultings),
                construction_designs: convertArrObjectToArrId(data.detail.construction_designs),
                landscape_designs: convertArrObjectToArrId(data.detail.landscape_designs),
                distribution_managements: convertArrObjectToArrId(data.detail.distribution_managements),
                building_managements: convertArrObjectToArrId(data.detail.building_managements),
            },
            is_draft: PROJECT_SURVEY_RESULT_DRAFT.FINAL
        }
    }


    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params;
        if (step === TAKE_PROJECT_SURVEY_STEP.LOCATION_FLOOR_MAP) {
            params = getDataStep2(data)
        }
        if (step === TAKE_PROJECT_SURVEY_STEP.UTILITIES_SERVICE) {
            params = getDataStep3(data)
        }
        if (step === TAKE_PROJECT_SURVEY_STEP.DETAIL_INFORMATION) {
            params = getDataStep4(data)
        }

        let resApi = await RealEstateAPI.updateProjectSurveyResult(data.id!, params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    const onCreateRooms = async (idSurvey, data): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params = {

        }

        console.log("PARAMSS", params)

        let resApi = await RealEstateAPI.updateProjectSurvey(idSurvey, data)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res;
    }



    return {
        data: data,
        setData: setData,
        onClear: onClear,
        onCreate: onCreate,
        onUpdate: onUpdate,
        step: step,
        setStep: setStep,
        dataFloorMap: dataFloorMap,
        onCreateRooms: onCreateRooms,
        getPropRoomClasses: getPropRoomClasses,
        getPropRoomTypes: getPropRoomTypes
    }
}