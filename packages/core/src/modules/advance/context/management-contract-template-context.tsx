import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'

export class ContractTemplateFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementContractTemplateContextType {
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    itemUpdate: any;
    setItemUpdate!: (value) => void;
}


interface IProviderProps {
    children: React.ReactNode
}

export const ManagementContractTemplateContext = React.createContext<ManagementContractTemplateContextType>(
    {
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        itemUpdate: undefined,
        setItemUpdate: () => { }
    }
)

export function useManagementContractTemplateContext(): ManagementContractTemplateContextType {
    return useContext(ManagementContractTemplateContext)
}

export const ManagementContractTemplateProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementContractTemplateContext()


    return <ManagementContractTemplateContext.Provider value={data}>
        {children}
    </ManagementContractTemplateContext.Provider>
})

const useProviderManagementContractTemplateContext = (): ManagementContractTemplateContextType => {
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [itemUpdate, setItemUpdate] = React.useState<any>()
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }

    return {
        isCreateOrUpdate,
        setCreateOrUpdate,
        onRefresh,
        isRefreshing,
        itemUpdate,
        setItemUpdate,
    }
}
