import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { generateCodeFromApiResponse } from "../../../../based/common";
import { RealEstateAPI, SystemAPI } from "../../../../based/servers";
import { CreateSurveyPlanModel, ProjectSurveyModel, ResponseUseCase } from "../../../../models";
import { useCoreStores } from "../../../../stores";
import { useManagementProjectSurveyContext } from "../management-project-survey-context";
import { useProjectSurveyDetailContext } from "../project-survey-detail-provider";

export type CreateProjectSurveyContextType = {
    data: ProjectSurveyModel;
    setData: (value: ProjectSurveyModel) => void;
    onClear: () => void
    onCreate: () => Promise<ResponseUseCase<any>>;
    onUpdate: (idProject) => Promise<ResponseUseCase<any>>;
    onValidate: () => Promise<any>;
    dataRoomTypes: any[];
    setDataRoomTypes: (value: any) => void;
}
export const CreateProjectSurveyContext = React.createContext<CreateProjectSurveyContextType>({
    data: new ProjectSurveyModel(),
    setData: (value: ProjectSurveyModel) => { throw "" },
    onClear: () => { },
    onCreate: () => new Promise(() => { }),
    onUpdate: (idProject) => new Promise(() => { }),
    onValidate: () => new Promise(() => { }),
    dataRoomTypes: [],
    setDataRoomTypes: (value: any) => { throw "" }
});
export function useCreateProjectSurveyContext(): CreateProjectSurveyContextType {
    return useContext(CreateProjectSurveyContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateProjectSurveyProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateProjectSurveyContext()

    return <CreateProjectSurveyContext.Provider value={zoomUsValue}>{children}</CreateProjectSurveyContext.Provider>
})

const useProviderCreateProjectSurveyContext = (): CreateProjectSurveyContextType => {
    const { filter, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementProjectSurveyContext()
    const [data, setData] = useState<ProjectSurveyModel>(new ProjectSurveyModel())
    const [dataRoomTypes, setDataRoomTypes] = useState<any[]>([])
    const { id: idSurvey, itemUpdate } = useProjectSurveyDetailContext()
    const { sessionStore } = useCoreStores()

    useEffect(() => {
        if (isCreateOrUpdate) {
            getCodeByType()
        }
    }, [isCreateOrUpdate])

    const onClear = () => {
        setData(new ProjectSurveyModel())
    }

    const initData = {
    }

    const onValidate = async () => {
        let isValid = true;

        return isValid
    }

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


    //Thêm mới kế hoạch khảo sát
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
        let params: CreateSurveyPlanModel = {
            code: data?.code,
            project_id: data?.project?.id, // DỰ án\
            property_id: data?.property_id, // Bất động sản
            survey_expected_date: data?.survey_expected_date,
            survey_performer_infors: data?.survey_performer_infors,
            survey_support_infors: data?.survey_support_infors,
            note: data?.note,
            address: data?.project?.address,
            province: data?.project?.province,
            district: data?.project?.district,
            ward: data?.project?.ward,
            province_gso_id: data?.project?.province_gso_id,
            district_gso_id: data?.project?.district_gso_id,
            ward_gso_id: data?.project?.ward_gso_id,
            created_at: data?.created_at,
            created_by_name: data?.created_by_name,
            created_by_id: data?.created_by_id
        }

        console.log("DATA PARAMS: ", params)
        let resApi = await RealEstateAPI.postProjectSurvey(params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }
    const onUpdate = async (idSurvey): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        if (itemUpdate) {
            let params = {
                ...itemUpdate,
                // survey_content: {
                //     ...itemUpdate?.survey_content,
                //     last_update_by_infor: {
                //         id: sessionStore?.profile?.id,
                //         name:sessionStore?.profile?.fullname,
                //         email: sessionStore?.profile?.email,
                //     }
                // }
            }

            console.log("PARAMSS", params)

            let resApi = await RealEstateAPI.updateProjectSurvey(idSurvey, params)
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
            } else {
                res.status = false
                res.message = resApi.Message
            }
            return res
        }
        return res;
    }


    return {
        data: data,
        setData: setData,
        onClear: onClear,
        onCreate: onCreate,
        onUpdate: onUpdate,
        onValidate: onValidate,
        dataRoomTypes: dataRoomTypes,
        setDataRoomTypes: setDataRoomTypes
    }
}