import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'

export class ManagementConversitionRateStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementConversitionRateContextType {
    filter?: FilterManagementConversitionRateType;
    setFilter!: (value) => void
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementConversitionRateType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementConversitionRateContext = React.createContext<ManagementConversitionRateContextType>(
    {
        filter: undefined,
        setFilter: (value) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementConversitionRateContext(): ManagementConversitionRateContextType {
    return useContext(ManagementConversitionRateContext)
}

export const ManagementConversitionRateProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementConversitionRateContext()


    return <ManagementConversitionRateContext.Provider value={data}>
        {children}
    </ManagementConversitionRateContext.Provider>
})

const useProviderManagementConversitionRateContext = (): ManagementConversitionRateContextType => {
    const [filter, setFilter] = React.useState<FilterManagementConversitionRateType>(new FilterManagementConversitionRateType())
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }

    return {
        filter,
        setFilter,
        isRefreshing,
        onRefresh,
    }
}
