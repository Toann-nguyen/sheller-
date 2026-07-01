import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { RefunđepositModel } from '../../../models'

export class ManagementRefundDepositContextType {
    filter?: FilterManagementRefundDepositType;
    itemUpdate?: RefunđepositModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementRefundDepositType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementRefundDepositContext = React.createContext<ManagementRefundDepositContextType>(
    {
        filter: undefined,
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementRefundDepositContext(): ManagementRefundDepositContextType {
    return useContext(ManagementRefundDepositContext)
}

export const ManagementRefundDepositProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementRefundDepositContext()


    return <ManagementRefundDepositContext.Provider value={data}>
        {children}
    </ManagementRefundDepositContext.Provider>
})

const useProviderManagementRefundDepositContext = (): ManagementRefundDepositContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<RefunđepositModel>()
    const [filter, setFilter] = React.useState<FilterManagementRefundDepositType>(new FilterManagementRefundDepositType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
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
    }
}
