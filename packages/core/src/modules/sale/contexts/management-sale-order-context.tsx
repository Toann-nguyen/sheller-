import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
export class ManagementSaleOrderContextType {
    filter?: FilterManagementSaleOrderType;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementSaleOrderType {
    @observable created_at: string = `${moment().subtract(30, 'days').format('YYYY-MM-DD')},${moment().format("YYYY-MM-DD")}`

    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManagementSaleOrderContext = React.createContext<ManagementSaleOrderContextType>(
    {
        filter: undefined,
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementSaleOrderContext(): ManagementSaleOrderContextType {
    return useContext(ManagementSaleOrderContext)
}

export const ManagementSaleOrderProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementSaleOrderContext()


    return <ManagementSaleOrderContext.Provider value={data}>
        {children}
    </ManagementSaleOrderContext.Provider>
})

const useProviderManagementSaleOrderContext = (): ManagementSaleOrderContextType => {
    const [filter, setFilter] = React.useState<FilterManagementSaleOrderType>(new FilterManagementSaleOrderType())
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
        onRefresh,
        isRefreshing,
    }
}
