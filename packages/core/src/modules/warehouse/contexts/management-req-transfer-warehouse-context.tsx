import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'


export class ManagementTransferRequirementsStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementTransferRequirementsWarehousesContextType {
    filter?: FilterManagementTransferRequirementsWarehousesType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementTransferRequirementsWarehousesType {
    @observable start?: moment.Moment = moment().startOf("week");
    @observable end?: moment.Moment = moment().endOf("week");
    @observable type?: any;
    @observable types: ManagementTransferRequirementsStatusFilterType[] = [{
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

export const ManagementTransferRequirementsWarehousesContext = React.createContext<ManagementTransferRequirementsWarehousesContextType>(
    {
        filter: undefined,
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementTransferRequirementsWarehousesContext(): ManagementTransferRequirementsWarehousesContextType {
    return useContext(ManagementTransferRequirementsWarehousesContext)
}

export const ManagementTransferRequirementsWarehousesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementTransferRequirementsWarehousesContext()


    return <ManagementTransferRequirementsWarehousesContext.Provider value={data}>
        {children}
    </ManagementTransferRequirementsWarehousesContext.Provider>
})

const useProviderManagementTransferRequirementsWarehousesContext = (): ManagementTransferRequirementsWarehousesContextType => {
    const [filter, setFilter] = React.useState<FilterManagementTransferRequirementsWarehousesType>(new FilterManagementTransferRequirementsWarehousesType())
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
        isCreateOrUpdate,
        setCreateOrUpdate,
        onRefresh,
        isRefreshing,
    }
}
