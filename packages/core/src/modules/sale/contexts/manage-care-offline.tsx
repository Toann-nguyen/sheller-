import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'


export class ManagementCareOfflineFillter {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementCareOfflineContextType {
    filter?: ManagementCareOfflineType;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class ManagementCareOfflineType {
    @observable start?: moment.Moment = moment().startOf("week");
    @observable end?: moment.Moment = moment().endOf("week");
    @observable type?: any;
    @observable types: ManagementCareOfflineFillter[] = [{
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

export const ManagementCareOfflineContext = React.createContext<ManagementCareOfflineContextType>(
    {
        filter: undefined,
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementCareOfflineContext(): ManagementCareOfflineContextType {
    return useContext(ManagementCareOfflineContext)
}

export const ManagementCareOfflineProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementCareOfflineContext()


    return <ManagementCareOfflineContext.Provider value={data}>
        {children}
    </ManagementCareOfflineContext.Provider>
})

const useProviderManagementCareOfflineContext = (): ManagementCareOfflineContextType => {
    const [filter, setFilter] = React.useState<ManagementCareOfflineType>(new ManagementCareOfflineType())
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }
    return {
        filter,
        onRefresh,
        isRefreshing,
    }
}
