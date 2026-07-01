import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { PackingWarehouseModel } from '../../../models'

export class ManagementPackingStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementPackingWarehousesContextType {
    filter?: FilterManagementPackingWarehousesType;
    itemUpdate?: PackingWarehouseModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementPackingWarehousesType {
    @observable start?: moment.Moment = moment().startOf("month");
    @observable end?: moment.Moment = moment().endOf("month");
    @observable type?: any;
    @observable types: ManagementPackingStatusFilterType[] = [{
        type: StatusSortWarehouse.created_at,
        start: moment().startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    }]

    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementPackingWarehousesContext = React.createContext<ManagementPackingWarehousesContextType>(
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

export function useManagementPackingWarehousesContext(): ManagementPackingWarehousesContextType {
    return useContext(ManagementPackingWarehousesContext)
}

export const ManagementPackingWarehousesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementPackingWarehousesContext()


    return <ManagementPackingWarehousesContext.Provider value={data}>
        {children}
    </ManagementPackingWarehousesContext.Provider>
})

const useProviderManagementPackingWarehousesContext = (): ManagementPackingWarehousesContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<PackingWarehouseModel>()
    const [filter, setFilter] = React.useState<FilterManagementPackingWarehousesType>(new FilterManagementPackingWarehousesType())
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
