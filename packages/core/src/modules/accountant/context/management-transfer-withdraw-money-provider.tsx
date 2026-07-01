import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusFilterOrderProcess, StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { POPUP_CREATE_EXPENDITURE_TYPE, TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE, TransferWithdrawalMoneyModel } from '../../../models'

export class ManagementTransferWithdrawMoneyFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class FilterManagementTransferWithdrawMoneyType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY');
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY');
    @observable typeFilter: StatusFilterOrderProcess = StatusFilterOrderProcess.expected_date;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementTransferWithdrawMoneyContextType {
    filter?: FilterManagementTransferWithdrawMoneyType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    activeOpenScreen?: POPUP_CREATE_EXPENDITURE_TYPE;
    setActiveOpenScreen!: (value?: POPUP_CREATE_EXPENDITURE_TYPE) => void;
    itemUpdate?: TransferWithdrawalMoneyModel;
    setItemUpdate!: (value: TransferWithdrawalMoneyModel) => void;
    tabActive?: TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE;
    setTabActive!: (value: TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE) => void;
}


export const ManagementTransferWithdrawMoneyContext = React.createContext<ManagementTransferWithdrawMoneyContextType>(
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

export function useManagementTransferWithdrawMoneyContext(): ManagementTransferWithdrawMoneyContextType {
    return useContext(ManagementTransferWithdrawMoneyContext)
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManagementTransferWithdrawMoneyProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementTransferWithdrawMoneyContext()


    return <ManagementTransferWithdrawMoneyContext.Provider value={data}>
        {children}
    </ManagementTransferWithdrawMoneyContext.Provider>
})

const useProviderManagementTransferWithdrawMoneyContext = (): ManagementTransferWithdrawMoneyContextType => {
    const [filter, setFilter] = React.useState<FilterManagementTransferWithdrawMoneyType>(new FilterManagementTransferWithdrawMoneyType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [tabActive, setTabActive] = React.useState<TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE | undefined>(TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE.MONEY_TRANSFER_HISTORY)
    const [itemUpdate, setItemUpdate] = React.useState<TransferWithdrawalMoneyModel | undefined>(undefined)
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
