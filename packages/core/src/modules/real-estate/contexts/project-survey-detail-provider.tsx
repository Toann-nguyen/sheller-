import { observer } from 'mobx-react'
import * as React from 'react'
import { useContext } from 'react'
import { KEY_PERSONAL_SERVICE } from '../../../based/servers'
import { ProjectSurveyResultModel } from '../../../models'
import { ProjectSurveyResultUseCase } from '../usecase'

type StateShowHideDetailType = {
    key: KEY_PERSONAL_SERVICE
    isShow: boolean;
}

export class ProjectSurveyDetailContextType {
    isUpdate?: boolean;
    setUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    itemUpdate?: ProjectSurveyResultModel;
    setItemUpdate!: (value: ProjectSurveyResultModel) => void;
    checkShowContent!: (key: string) => boolean;
    handleToggleStateContent!: (key: string) => void;
    id?: Number;
}


export const ProjectSurveyDetailContext = React.createContext<ProjectSurveyDetailContextType>(
    {
        isUpdate: undefined,
        setUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        itemUpdate: undefined,
        setItemUpdate: () => { },
        checkShowContent: (key) => { throw "" },
        handleToggleStateContent: (key) => { },
        id: undefined
    }
)

export function useProjectSurveyDetailContext(): ProjectSurveyDetailContextType {
    return useContext(ProjectSurveyDetailContext)
}

interface IProviderProps {
    children: React.ReactNode
    id: Number;
}

export const ProjectSurveyDetailProvider = observer(({ children, id }: IProviderProps) => {
    const data = useProviderProjectSurveyDetailContext(id)


    return <ProjectSurveyDetailContext.Provider value={data}>
        {children}
    </ProjectSurveyDetailContext.Provider>
})

const useProviderProjectSurveyDetailContext = (id: Number): ProjectSurveyDetailContextType => {
    const [isUpdate, setUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [itemUpdate, setItemUpdate] = React.useState<ProjectSurveyResultModel>(new ProjectSurveyResultModel)
    const [stateContent, setStateContent] = React.useState<StateShowHideDetailType[]>([
        { key: KEY_PERSONAL_SERVICE.LOCATION, isShow: true },
        { key: KEY_PERSONAL_SERVICE.FLOOR_MAP, isShow: true },
        { key: KEY_PERSONAL_SERVICE.FEATURE, isShow: true },
        { key: KEY_PERSONAL_SERVICE.LIMIT, isShow: true },
        { key: KEY_PERSONAL_SERVICE.SERVICE, isShow: true },
        { key: KEY_PERSONAL_SERVICE.DETAIL_INFO, isShow: true }
    ]);
    const onRefresh = async () => {
        await getDetail()
    }

    React.useEffect(() => {
        if (id) {
            onRefresh()
        }
    }, [id])

    const checkShowContent = (key: string): boolean => {
        return stateContent?.find(item => item.key === key)?.isShow ?? false;
    }

    const handleToggleStateContent = (key: string) => {
        const newState = stateContent?.map(item => {
            if (item.key === key) {
                return {
                    ...item,
                    isShow: !item.isShow
                }
            }
            return item;
        });
        setStateContent(newState);
    }

    const initData = async (data: ProjectSurveyResultModel) => {
        itemUpdate.id = data?.id;
        itemUpdate.project_id = data?.project_id;
        itemUpdate.property_id = data?.property_id;
        itemUpdate.survey_plan_id = data?.survey_plan_id;
        itemUpdate.code = data?.code;
        itemUpdate.type = data?.type;
        itemUpdate.survey_date = data?.survey_date;
        itemUpdate.survey_expected_date = data?.survey_expected_date;
        itemUpdate.survey_performer_infors = data?.survey_performer_infors;
        itemUpdate.survey_support_infors = data?.survey_support_infors;
        itemUpdate.note = data?.note;
        itemUpdate.reason = data.reason;
        itemUpdate.structure = data.structure;
        itemUpdate.map = data.map;
        itemUpdate.category_ids = data.category_ids;
        itemUpdate.services = data.services;
        itemUpdate.restrictions = data.restrictions;
        itemUpdate.utilities = data.utilities;
        itemUpdate.furnitures = data.furnitures;
        itemUpdate.detail = data.detail;
        itemUpdate.wishes_purpose = data.wishes_purpose;
        itemUpdate.rental_purpose = data.rental_purpose;
        itemUpdate.has_multiple_zone = data.has_multiple_zone;
        itemUpdate.is_draft = data.is_draft;
        itemUpdate.created_by_id = data.created_by_id;
        itemUpdate.created_by_name = data.created_by_name;
        itemUpdate.created_at = data.created_at
        itemUpdate.lastest_update_at = data.lastest_update_at
        itemUpdate.deleted_at = data.deleted_at;

        itemUpdate.status = data?.status;
        itemUpdate.project = data?.project;
    }

    const getDetail = async () => {
        try {
            setRefreshing(true)
            const params = {
                include: "project"
            }
            let uc = new ProjectSurveyResultUseCase();
            let res = await uc.fetchDetailInternal(Number(id), params);
            if (res.status) {
                if (res.data) {
                    await initData(res.data as ProjectSurveyResultModel)
                }
            }
        } catch (error) {
            console.log(error)
        } finally {
            setRefreshing(false)
        }
    }

    return {
        itemUpdate,
        setItemUpdate,
        isUpdate,
        setUpdate,
        onRefresh,
        isRefreshing,
        checkShowContent,
        handleToggleStateContent,
        id
    }
}
