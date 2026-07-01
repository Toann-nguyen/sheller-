import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortBill, StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { AccountantScreentType, InCommingPlanModel, POPUP_CREATE_SCREEN_TYPE } from '../../../models'

export class ManagementAccountantBillsFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class FilterManagementAccountantBillsType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY');
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY');
    @observable typeFilter: StatusSortBill = StatusSortBill.expected_date;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementAccountantBillsContextType {
    filter?: FilterManagementAccountantBillsType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    activeOpenScreen?: POPUP_CREATE_SCREEN_TYPE;
    setActiveOpenScreen!: (value?: POPUP_CREATE_SCREEN_TYPE) => void;
    itemUpdate?: InCommingPlanModel;
    setItemUpdate!: (value: InCommingPlanModel) => void;
    tabActive?: AccountantScreentType;
    setTabActive!: (value: AccountantScreentType) => void;
}


export const ManagementAccountantBillsContext = React.createContext<ManagementAccountantBillsContextType>(
    {
        filter: undefined,
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        tabActive: undefined,
        itemUpdate: undefined,
        activeOpenScreen: undefined,
        setActiveOpenScreen: (value?: POPUP_CREATE_SCREEN_TYPE) => { },
        setItemUpdate: () => { },
        setTabActive: () => { }
    }
)

export function useManagementAccountantBillsContext(): ManagementAccountantBillsContextType {
    return useContext(ManagementAccountantBillsContext)
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManagementAccountantBillsProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementAccountantBillsContext()


    return <ManagementAccountantBillsContext.Provider value={data}>
        {children}
    </ManagementAccountantBillsContext.Provider>
})

const useProviderManagementAccountantBillsContext = (): ManagementAccountantBillsContextType => {
    const [filter, setFilter] = React.useState<FilterManagementAccountantBillsType>(new FilterManagementAccountantBillsType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [tabActive, setTabActive] = React.useState<AccountantScreentType | undefined>(AccountantScreentType.DEADLINE_OVERDUE)
    const [itemUpdate, setItemUpdate] = React.useState<InCommingPlanModel | undefined>(undefined)
    const [activeOpenScreen, setActiveOpenScreen] = React.useState<POPUP_CREATE_SCREEN_TYPE | undefined>(undefined)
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
