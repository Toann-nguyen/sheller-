import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { PaymentOrderModel } from '../../../models'



export class ManagementPaymentOrdersContextType {
    filter?: FilterManagementPaymentOrdersType;
    itemUpdate?: PaymentOrderModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementPaymentOrdersType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementPaymentOrdersContext = React.createContext<ManagementPaymentOrdersContextType>(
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

export function useManagementPaymentOrdersContext(): ManagementPaymentOrdersContextType {
    return useContext(ManagementPaymentOrdersContext)
}

export const ManagementPaymentOrdersProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementPaymentOrdersContext()


    return <ManagementPaymentOrdersContext.Provider value={data}>
        {children}
    </ManagementPaymentOrdersContext.Provider>
})

const useProviderManagementPaymentOrdersContext = (): ManagementPaymentOrdersContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<PaymentOrderModel>()
    const [filter, setFilter] = React.useState<FilterManagementPaymentOrdersType>(new FilterManagementPaymentOrdersType())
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
