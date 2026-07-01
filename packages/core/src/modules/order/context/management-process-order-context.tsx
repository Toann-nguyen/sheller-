import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, StatusWarehouseProcessOrderList, TYPE_DATE } from '../../../based/assets'

export interface CheckboxState {
    id: number;
    checked: boolean;
    disabled: boolean;
    editable: boolean;
}


export class ManagementProcessOrderFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementProcessOrderContextType {
    filter?: FilterManagementProcessOrderType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    warehouseState?: CheckboxState[];
    setWarehouseState!: React.Dispatch<React.SetStateAction<CheckboxState[]>>
}

export class FilterManagementProcessOrderType {
    @observable start?: string = moment().subtract(30, 'days').format('YYYY-MM-DD')
    @observable end?: string = moment().format('YYYY-MM-DD');
    @observable typeFilter: StatusWarehouseProcessOrderList = StatusWarehouseProcessOrderList.created_at;
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManagementProcessOrderContext = React.createContext<ManagementProcessOrderContextType>(
    {
        filter: undefined,
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        warehouseState: [],
        setWarehouseState: () => { throw new Error("setWarehouseState function must be implemented") }
    }
)

export function useManagementProcessOrderContext(): ManagementProcessOrderContextType {
    return useContext(ManagementProcessOrderContext)
}

export const ManagementProcessOrderProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementProcessOrderContext()


    return <ManagementProcessOrderContext.Provider value={data}>
        {children}
    </ManagementProcessOrderContext.Provider>
})

const useProviderManagementProcessOrderContext = (): ManagementProcessOrderContextType => {
    const [filter, setFilter] = React.useState<FilterManagementProcessOrderType>(new FilterManagementProcessOrderType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [warehouseState, setWarehouseState] = React.useState<CheckboxState[]>([]);
    const [shippingState, setShippingState] = React.useState<CheckboxState[]>([]);
    const [paymentState, setPaymentState] = React.useState<CheckboxState[]>([]);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }
    return {
        filter,
        isCreateOrUpdate,
        setCreateOrUpdate,
        onRefresh,
        isRefreshing,
        warehouseState,
        setWarehouseState,
    }
}
