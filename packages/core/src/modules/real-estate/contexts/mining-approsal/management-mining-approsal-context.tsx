import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { PROPS_MINING_APPROSAL_SCREEN } from '../../../../based/servers'
import { ProjectSurveyModel } from '../../../../models'

export class ManagementMiningApprosalFilterType {
    @observable start?: string;
    @observable end?: string;
    constructor() {
        makeObservable(this);
    }
}

export class FilterManagementMiningApprosalType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY');
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY');
    constructor() {
        makeObservable(this);
    }
}

export class ManagementMiningApprosalContextType {
    filter?: FilterManagementMiningApprosalType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    isCreateOrUpdateDetail?: boolean;
    setCreateOrUpdateDetail!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    itemUpdate?: ProjectSurveyModel;
    setItemUpdate!: (value?: ProjectSurveyModel) => void;
    tabActive?: PROPS_MINING_APPROSAL_SCREEN;
    setTabActive!: (value: PROPS_MINING_APPROSAL_SCREEN) => void;
}


export const ManagementMiningApprosalContext = React.createContext<ManagementMiningApprosalContextType>(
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
        setItemUpdate: () => { },
        setTabActive: () => { }
    }
)

export function useManagementMiningApprosalContext(): ManagementMiningApprosalContextType {
    return useContext(ManagementMiningApprosalContext)
}

interface IProviderProps {
    children: React.ReactNode,
}


export const ManagementMiningApprosalProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementMiningApprosalContext()


    return <ManagementMiningApprosalContext.Provider value={data}>
        {children}
    </ManagementMiningApprosalContext.Provider>
})

const useProviderManagementMiningApprosalContext = (): ManagementMiningApprosalContextType => {
    const [filter, setFilter] = React.useState<FilterManagementMiningApprosalType>(new FilterManagementMiningApprosalType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isCreateOrUpdateDetail, setCreateOrUpdateDetail] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [tabActive, setTabActive] = React.useState<PROPS_MINING_APPROSAL_SCREEN | undefined>(PROPS_MINING_APPROSAL_SCREEN.ALL)
    const [itemUpdate, setItemUpdate] = React.useState<ProjectSurveyModel | undefined>(undefined)

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }
    return {
        filter,
        itemUpdate,
        setItemUpdate,
        isCreateOrUpdate,
        setCreateOrUpdate,
        isCreateOrUpdateDetail,
        setCreateOrUpdateDetail,
        onRefresh,
        isRefreshing,
        tabActive,
        setTabActive
    }
}
