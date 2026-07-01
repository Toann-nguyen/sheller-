import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { ADVANCE_REFUND_MONEY_STATUS, CreateAdvanceRefundMoneyModel, STATUS_FILTER_ADVANCE_REFUND_MONEY } from '../../../models'

export class ManagementAdvanceMoneyStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementAdvanceMoneyContextType {
    filter?: FilterManagementAdvanceMoneyType;
    itemUpdate?: CreateAdvanceRefundMoneyModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    tabActive?: ADVANCE_REFUND_MONEY_STATUS;
    setTabActive!: (ADVANCE_REFUND_MONEY_STATUS) => void;
    step?: number;
    setStep!: (value: number) => void;
    openModalTransferMoney?: boolean;
    setOpenModalTransferMoney!: (value: boolean) => void;
}

export class FilterManagementAdvanceMoneyType {
    // @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    // @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    filterStatus?: STATUS_FILTER_ADVANCE_REFUND_MONEY[] = [STATUS_FILTER_ADVANCE_REFUND_MONEY.STATUS, STATUS_FILTER_ADVANCE_REFUND_MONEY.TYPE, STATUS_FILTER_ADVANCE_REFUND_MONEY.RECEIVER_TYPE, STATUS_FILTER_ADVANCE_REFUND_MONEY.RETURN_ADVANCES_STATUS]
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementAdvanceMoneyContext = React.createContext<ManagementAdvanceMoneyContextType>(
    {
        filter: undefined,
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        tabActive: undefined,
        setTabActive: (value) => { throw "" },
        step: undefined,
        setStep: (value: number) => { throw "" },
        openModalTransferMoney: false,
        setOpenModalTransferMoney: (value: boolean) => { throw "" },
    }
)

export function useManagementAdvanceMoneyContext(): ManagementAdvanceMoneyContextType {
    return useContext(ManagementAdvanceMoneyContext)
}

export const ManagementAdvanceMoneyProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementAdvanceMoneyContext()


    return <ManagementAdvanceMoneyContext.Provider value={data}>
        {children}
    </ManagementAdvanceMoneyContext.Provider>
})

const useProviderManagementAdvanceMoneyContext = (): ManagementAdvanceMoneyContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<CreateAdvanceRefundMoneyModel>()
    const [filter, setFilter] = React.useState<FilterManagementAdvanceMoneyType>(new FilterManagementAdvanceMoneyType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [tabActive, setTabActive] = React.useState<ADVANCE_REFUND_MONEY_STATUS | undefined>(ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE)
    const [step, setStep] = React.useState<number>(1)
    const [openModalTransferMoney, setOpenModalTransferMoney] = React.useState(false)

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
        onRefresh,
        isRefreshing,
        tabActive,
        setTabActive,
        step,
        setStep,
        openModalTransferMoney,
        setOpenModalTransferMoney,
    }
}
