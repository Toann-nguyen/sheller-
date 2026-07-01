import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'

export class ManagementMessageTemplateOAContextType {
    filter!: FilterManagementMessageTemplateOAType;
    itemUpdate?: any;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementMessageTemplateOAType {
    @observable start: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementMessageTemplateOAContext = React.createContext<ManagementMessageTemplateOAContextType>(
    {
        filter: new FilterManagementMessageTemplateOAType(),
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementMessageTemplateOAContext(): ManagementMessageTemplateOAContextType {
    return useContext(ManagementMessageTemplateOAContext)
}

export const ManagementMessageTemplateOAProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementMessageTemplateOAContext()


    return <ManagementMessageTemplateOAContext.Provider value={data}>
        {children}
    </ManagementMessageTemplateOAContext.Provider>
})

const useProviderManagementMessageTemplateOAContext = (): ManagementMessageTemplateOAContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<any>()
    const [filter, setFilter] = React.useState<FilterManagementMessageTemplateOAType>(new FilterManagementMessageTemplateOAType())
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
