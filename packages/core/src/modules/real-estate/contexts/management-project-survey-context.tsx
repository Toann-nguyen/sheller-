import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusFilterOrderProcess, StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { KEY_PERSONAL_SERVICE, PROJECT_SURVEY_SCREEN } from '../../../based/servers'
import { POPUP_CREATE_EXPENDITURE_TYPE, ProjectSurveyModel } from '../../../models'


type StateShowHideDetailType = {
    key: KEY_PERSONAL_SERVICE
    isShow: boolean;
}

export class ManagementProjectSurveyFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class FilterManagementProjectSurveyType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY');
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY');
    @observable typeFilter: StatusFilterOrderProcess = StatusFilterOrderProcess.expected_date;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementProjectSurveyContextType {
    filter?: FilterManagementProjectSurveyType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    isCreateOrUpdateDetail?: boolean;
    setCreateOrUpdateDetail!: (value) => void;
    isCreateOrUpdateTakeSurvey?: boolean;
    setCreateOrUpdateTakeSurvey!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    activeOpenScreen?: POPUP_CREATE_EXPENDITURE_TYPE;
    setActiveOpenScreen!: (value?: POPUP_CREATE_EXPENDITURE_TYPE) => void;
    itemUpdate?: ProjectSurveyModel;
    setItemUpdate!: (value?: ProjectSurveyModel) => void;
    tabActive?: PROJECT_SURVEY_SCREEN;
    setTabActive!: (value: PROJECT_SURVEY_SCREEN) => void;
    checkShowContent!: (key: string) => boolean;
    handleToggleStateContent!: (key: string) => void;
}


export const ManagementProjectSurveyContext = React.createContext<ManagementProjectSurveyContextType>(
    {
        filter: undefined,
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        isCreateOrUpdateDetail: undefined,
        setCreateOrUpdateDetail: (value: boolean) => { throw "" },
        isCreateOrUpdateTakeSurvey: undefined,
        setCreateOrUpdateTakeSurvey: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        tabActive: undefined,
        itemUpdate: undefined,
        activeOpenScreen: undefined,
        setActiveOpenScreen: (value?: POPUP_CREATE_EXPENDITURE_TYPE) => { },
        setItemUpdate: () => { },
        setTabActive: () => { },
        checkShowContent: (key) => { throw "" },
        handleToggleStateContent: (key) => { },
    }
)

export function useManagementProjectSurveyContext(): ManagementProjectSurveyContextType {
    return useContext(ManagementProjectSurveyContext)
}

interface IProviderProps {
    children: React.ReactNode,
}


export const ManagementProjectSurveyProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementProjectSurveyContext()


    return <ManagementProjectSurveyContext.Provider value={data}>
        {children}
    </ManagementProjectSurveyContext.Provider>
})

const useProviderManagementProjectSurveyContext = (): ManagementProjectSurveyContextType => {
    const [filter, setFilter] = React.useState<FilterManagementProjectSurveyType>(new FilterManagementProjectSurveyType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isCreateOrUpdateDetail, setCreateOrUpdateDetail] = React.useState<boolean>(false)
    const [isCreateOrUpdateTakeSurvey, setCreateOrUpdateTakeSurvey] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [tabActive, setTabActive] = React.useState<PROJECT_SURVEY_SCREEN | undefined>(PROJECT_SURVEY_SCREEN.DUE_SOON)
    const [itemUpdate, setItemUpdate] = React.useState<ProjectSurveyModel | undefined>(undefined)
    const [activeOpenScreen, setActiveOpenScreen] = React.useState<POPUP_CREATE_EXPENDITURE_TYPE | undefined>(undefined)

    const [stateContent, setStateContent] = React.useState<StateShowHideDetailType[]>([
        { key: KEY_PERSONAL_SERVICE.LOCATION, isShow: true },
        { key: KEY_PERSONAL_SERVICE.FLOOR_MAP, isShow: true },
        { key: KEY_PERSONAL_SERVICE.FEATURE, isShow: true },
        { key: KEY_PERSONAL_SERVICE.LIMIT, isShow: true },
        { key: KEY_PERSONAL_SERVICE.SERVICE, isShow: true },
        { key: KEY_PERSONAL_SERVICE.DETAIL_INFO, isShow: true }
    ]);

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

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }
    return {
        filter,
        activeOpenScreen,
        setActiveOpenScreen,
        itemUpdate,
        setItemUpdate,
        isCreateOrUpdate,
        setCreateOrUpdate,
        isCreateOrUpdateDetail,
        setCreateOrUpdateDetail,
        isCreateOrUpdateTakeSurvey,
        setCreateOrUpdateTakeSurvey,
        onRefresh,
        isRefreshing,
        tabActive,
        setTabActive,
        checkShowContent,
        handleToggleStateContent,
    }
}
