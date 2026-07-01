import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { TransferModel } from '../../../models'

export class ManagementTransferWarehouseStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementTransferWarehouseWarehousesContextType {
    filter?: FilterManagementTransferWarehouseWarehousesType;
    itemUpdate?: TransferModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementTransferWarehouseWarehousesType {
    @observable start?: moment.Moment = moment().startOf("week");
    @observable end?: moment.Moment = moment().endOf("week");
    @observable type?: any;
    @observable types: ManagementTransferWarehouseStatusFilterType[] = [{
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

export const ManagementTransferWarehouseWarehousesContext = React.createContext<ManagementTransferWarehouseWarehousesContextType>(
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

export function useManagementTransferWarehouseWarehousesContext(): ManagementTransferWarehouseWarehousesContextType {
    return useContext(ManagementTransferWarehouseWarehousesContext)
}

export const ManagementTransferWarehouseWarehousesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementTransferWarehouseWarehousesContext()


    return <ManagementTransferWarehouseWarehousesContext.Provider value={data}>
        {children}
    </ManagementTransferWarehouseWarehousesContext.Provider>
})

const useProviderManagementTransferWarehouseWarehousesContext = (): ManagementTransferWarehouseWarehousesContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<TransferModel>()
    const [filter, setFilter] = React.useState<FilterManagementTransferWarehouseWarehousesType>(new FilterManagementTransferWarehouseWarehousesType())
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
