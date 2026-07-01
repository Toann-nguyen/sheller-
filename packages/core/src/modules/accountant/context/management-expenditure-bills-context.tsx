import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusFilterOrderProcess, StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { ExpenditureScreenType, POPUP_CREATE_EXPENDITURE_TYPE, SpendingPlanModel } from '../../../models'

export class ManagementExpenditureBillsFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class FilterManagementExpenditureBillsType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY');
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY');
    @observable typeFilter: StatusFilterOrderProcess = StatusFilterOrderProcess.expected_date;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementExpenditureBillsContextType {
    filter?: FilterManagementExpenditureBillsType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    activeOpenScreen?: POPUP_CREATE_EXPENDITURE_TYPE;
    setActiveOpenScreen!: (value?: POPUP_CREATE_EXPENDITURE_TYPE) => void;
    itemUpdate?: SpendingPlanModel;
    setItemUpdate!: (value: SpendingPlanModel) => void;
    tabActive?: ExpenditureScreenType;
    setTabActive!: (value: ExpenditureScreenType) => void;
}


export const ManagementExpenditureBillsContext = React.createContext<ManagementExpenditureBillsContextType>(
    {
        filter: undefined,
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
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

export function useManagementExpenditureBillsContext(): ManagementExpenditureBillsContextType {
    return useContext(ManagementExpenditureBillsContext)
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManagementExpenditureBillsProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementExpenditureBillsContext()


    return <ManagementExpenditureBillsContext.Provider value={data}>
        {children}
    </ManagementExpenditureBillsContext.Provider>
})

const useProviderManagementExpenditureBillsContext = (): ManagementExpenditureBillsContextType => {
    const [filter, setFilter] = React.useState<FilterManagementExpenditureBillsType>(new FilterManagementExpenditureBillsType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [tabActive, setTabActive] = React.useState<ExpenditureScreenType | undefined>(ExpenditureScreenType.DEADLINE_OVERDUE)
    const [itemUpdate, setItemUpdate] = React.useState<SpendingPlanModel | undefined>(undefined)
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
        onRefresh,
        isRefreshing,
        tabActive,
        setTabActive
    }
}
