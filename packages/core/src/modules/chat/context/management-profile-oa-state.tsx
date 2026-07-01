import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'

export class ManagementProfileOAContextType {
    filter!: FilterManagementProfileOAType;
    itemUpdate?: any;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementProfileOAType {
    @observable start: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementProfileOAContext = React.createContext<ManagementProfileOAContextType>(
    {
        filter: new FilterManagementProfileOAType(),
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementProfileOAContext(): ManagementProfileOAContextType {
    return useContext(ManagementProfileOAContext)
}

export const ManagementProfileOAProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementProfileOAContext()


    return <ManagementProfileOAContext.Provider value={data}>
        {children}
    </ManagementProfileOAContext.Provider>
})

const useProviderManagementProfileOAContext = (): ManagementProfileOAContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<any>()
    const [filter, setFilter] = React.useState<FilterManagementProfileOAType>(new FilterManagementProfileOAType())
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
