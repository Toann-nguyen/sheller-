import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { ExportWarehouseModel } from '../../../models'

export class ManagementExportStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementExportWarehousesContextType {
    filter?: FilterManagementExportWarehousesType;
    itemUpdate?: ExportWarehouseModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementExportWarehousesType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementExportWarehousesContext = React.createContext<ManagementExportWarehousesContextType>(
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

export function useManagementExportWarehousesContext(): ManagementExportWarehousesContextType {
    return useContext(ManagementExportWarehousesContext)
}

export const ManagementExportWarehousesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementExportWarehousesContext()


    return <ManagementExportWarehousesContext.Provider value={data}>
        {children}
    </ManagementExportWarehousesContext.Provider>
})

const useProviderManagementExportWarehousesContext = (): ManagementExportWarehousesContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<ExportWarehouseModel>()
    const [filter, setFilter] = React.useState<FilterManagementExportWarehousesType>(new FilterManagementExportWarehousesType())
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
