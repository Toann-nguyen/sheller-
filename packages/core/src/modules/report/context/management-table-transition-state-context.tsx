import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'

export class ManagementTableTransitionStateStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementTableTransitionStateContextType {
    filter?: FilterManagementTableTransitionStateType;
    setFilter!: (value) => void
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementTableTransitionStateType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementTableTransitionStateContext = React.createContext<ManagementTableTransitionStateContextType>(
    {
        filter: undefined,
        setFilter: (value) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementTableTransitionStateContext(): ManagementTableTransitionStateContextType {
    return useContext(ManagementTableTransitionStateContext)
}

export const ManagementTableTransitionStateProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementTableTransitionStateContext()


    return <ManagementTableTransitionStateContext.Provider value={data}>
        {children}
    </ManagementTableTransitionStateContext.Provider>
})

const useProviderManagementTableTransitionStateContext = (): ManagementTableTransitionStateContextType => {
    const [filter, setFilter] = React.useState<FilterManagementTableTransitionStateType>(new FilterManagementTableTransitionStateType())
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
