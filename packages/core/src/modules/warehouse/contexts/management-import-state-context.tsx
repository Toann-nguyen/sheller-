import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { ImportWarehouseModel } from '../../../models'

export class ManagementImportStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementImportWarehousesContextType {
    filter?: FilterManagementImportWarehousesType;
    itemUpdate?: ImportWarehouseModel;
    setItemUpdate!: (value) => void;
    setFilter!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementImportWarehousesType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementImportWarehousesContext = React.createContext<ManagementImportWarehousesContextType>(
    {
        filter: undefined,
        setFilter: (value) => { throw "" },
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementImportWarehousesContext(): ManagementImportWarehousesContextType {
    return useContext(ManagementImportWarehousesContext)
}

export const ManagementImportWarehousesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementImportWarehousesContext()


    return <ManagementImportWarehousesContext.Provider value={data}>
        {children}
    </ManagementImportWarehousesContext.Provider>
})

const useProviderManagementImportWarehousesContext = (): ManagementImportWarehousesContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<ImportWarehouseModel>()
    const [filter, setFilter] = React.useState<FilterManagementImportWarehousesType>(new FilterManagementImportWarehousesType())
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
        setFilter,
        itemUpdate,
        setItemUpdate,
        isCreateOrUpdate,
        setCreateOrUpdate,
        isRefreshing,
        onRefresh,
    }
}
