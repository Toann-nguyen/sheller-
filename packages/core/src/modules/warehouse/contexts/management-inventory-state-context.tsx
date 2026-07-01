import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { InventoryListModel } from '../../../models'

export class ManagementInventoryStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementInventoryContextType {
    filter?: FilterManagementInventorytWarehousesType;
    itemUpdate?: InventoryListModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementInventorytWarehousesType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementInventoryWarehousesContext = React.createContext<ManagementInventoryContextType>(
    {
        filter: new FilterManagementInventorytWarehousesType(),
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementInventoryWarehousesContext(): ManagementInventoryContextType {
    return useContext(ManagementInventoryWarehousesContext)
}

export const ManagementInventoryWarehousesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementInventoryWarehousesContext()


    return <ManagementInventoryWarehousesContext.Provider value={data}>
        {children}
    </ManagementInventoryWarehousesContext.Provider>
})

const useProviderManagementInventoryWarehousesContext = (): ManagementInventoryContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<InventoryListModel>()
    const [filter, setFilter] = React.useState<FilterManagementInventorytWarehousesType>(new FilterManagementInventorytWarehousesType())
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
        isRefreshing,
        onRefresh,
    }
}
