import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusFilterOrderProcess, TYPE_DATE } from '../../../../based/assets'
import { PROPS_PROPERTIES_SCREEN } from '../../../../based/servers'
import { POPUP_CREATE_EXPENDITURE_TYPE, ProjectRealEstateModel } from '../../../../models'

export class ManagementPropsPropertiesFilterType {
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class FilterManagementPropsPropertiesType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY');
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY');
    @observable typeFilter: StatusFilterOrderProcess = StatusFilterOrderProcess.expected_date;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementPropsPropertiesContextType {
    filter?: FilterManagementPropsPropertiesType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    isCreateOrUpdateDetail?: boolean;
    setCreateOrUpdateDetail!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    activeOpenScreen?: POPUP_CREATE_EXPENDITURE_TYPE;
    setActiveOpenScreen!: (value?: POPUP_CREATE_EXPENDITURE_TYPE) => void;
    itemUpdate?: ProjectRealEstateModel;
    setItemUpdate!: (value?: ProjectRealEstateModel) => void;
    tabActive?: PROPS_PROPERTIES_SCREEN;
    setTabActive!: (value: PROPS_PROPERTIES_SCREEN) => void;
}


export const ManagementPropsPropertiesContext = React.createContext<ManagementPropsPropertiesContextType>(
    {
        filter: undefined,
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        isCreateOrUpdateDetail: undefined,
        setCreateOrUpdateDetail: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        tabActive: undefined,
        itemUpdate: undefined,
        activeOpenScreen: undefined,
        setActiveOpenScreen: (value?: POPUP_CREATE_EXPENDITURE_TYPE) => { },
        setItemUpdate: () => { },
        setTabActive: () => { }
    }
)

export function useManagementPropsPropertiesContext(): ManagementPropsPropertiesContextType {
    return useContext(ManagementPropsPropertiesContext)
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManagementPropsPropertiesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementPropsPropertiesContext()


    return <ManagementPropsPropertiesContext.Provider value={data}>
        {children}
    </ManagementPropsPropertiesContext.Provider>
})

const useProviderManagementPropsPropertiesContext = (): ManagementPropsPropertiesContextType => {
    const [filter, setFilter] = React.useState<FilterManagementPropsPropertiesType>(new FilterManagementPropsPropertiesType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isCreateOrUpdateDetail, setCreateOrUpdateDetail] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [tabActive, setTabActive] = React.useState<PROPS_PROPERTIES_SCREEN | undefined>(PROPS_PROPERTIES_SCREEN.ALL)
    const [itemUpdate, setItemUpdate] = React.useState<ProjectRealEstateModel | undefined>(undefined)
    const [activeOpenScreen, setActiveOpenScreen] = React.useState<POPUP_CREATE_EXPENDITURE_TYPE | undefined>(undefined)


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
        onRefresh,
        isRefreshing,
        tabActive,
        setTabActive,
    }
}
