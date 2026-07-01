import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'


export class ManagementDuplicationContactDuplicationType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementDuplicationContactContextType {
    filter?: DuplicationManagementDuplicationContactType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class DuplicationManagementDuplicationContactType {
    @observable type?: any;
    @observable types: ManagementDuplicationContactDuplicationType[] = [{
        type: StatusSortWarehouse.created_at,
        start: moment().add(-1, 'month').format('YYYY-MM-DD'),
        end: moment().format('YYYY-MM-DD'),
    }]
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactNode;
}

export const ManagementDuplicationContactContext = React.createContext<ManagementDuplicationContactContextType>(
    {
        filter: undefined,
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementDuplicationContactContext(): ManagementDuplicationContactContextType {
    return useContext(ManagementDuplicationContactContext)
}

export const ManagementDuplicationContactProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementDuplicationContactContext()


    return <ManagementDuplicationContactContext.Provider value={data}>
        {children}
    </ManagementDuplicationContactContext.Provider>
})

const useProviderManagementDuplicationContactContext = (): ManagementDuplicationContactContextType => {
    const [filter, setFilter] = React.useState<DuplicationManagementDuplicationContactType>(new DuplicationManagementDuplicationContactType())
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
