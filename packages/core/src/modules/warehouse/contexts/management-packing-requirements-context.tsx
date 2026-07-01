import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { PackingRequirementsWarehouseModel } from '../../../models/warehouse-packing-requirements-model'


export class ManagementPackingRequirementsStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementPackingRequirementsWarehousesContextType {
    filter?: FilterManagementPackingRequirementsWarehousesType;
    itemUpdate?: PackingRequirementsWarehouseModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementPackingRequirementsWarehousesType {
    @observable start?: moment.Moment = moment().startOf("week");
    @observable end?: moment.Moment = moment().endOf("week");
    @observable type?: any;
    @observable types: ManagementPackingRequirementsStatusFilterType[] = [{
        type: StatusSortWarehouse.created_at,
        start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    }]
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementPackingRequirementsWarehousesContext = React.createContext<ManagementPackingRequirementsWarehousesContextType>(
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

export function useManagementPackingRequirementsWarehousesContext(): ManagementPackingRequirementsWarehousesContextType {
    return useContext(ManagementPackingRequirementsWarehousesContext)
}

export const ManagementPackingRequirementsWarehousesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementPackingRequirementsWarehousesContext()


    return <ManagementPackingRequirementsWarehousesContext.Provider value={data}>
        {children}
    </ManagementPackingRequirementsWarehousesContext.Provider>
})

const useProviderManagementPackingRequirementsWarehousesContext = (): ManagementPackingRequirementsWarehousesContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<PackingRequirementsWarehouseModel>()
    const [filter, setFilter] = React.useState<FilterManagementPackingRequirementsWarehousesType>(new FilterManagementPackingRequirementsWarehousesType())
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
