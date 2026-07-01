import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { KPI_API } from '../../../based/servers'
import { CriteriaKPIModel } from '../../../models'

export class ManagementFollowKPISaleStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementFollowKPISaleContextType {
    filter?: FilterManagementFollowKPISaleType;
    setFilter!: (value) => void
    onRefresh!: () => void;
    isRefreshing?: boolean;
    criterias!: any[];
}

export class FilterManagementFollowKPISaleType {
    @observable start?: string = moment().startOf('month').format('YYYY-MM-DD')
    @observable end?: string = moment().endOf('month').format('YYYY-MM-DD')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManagementFollowKPISaleContext = React.createContext<ManagementFollowKPISaleContextType>(
    {
        filter: undefined,
        setFilter: (value) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        criterias: []
    }
)

export function useManagementFollowKPISaleContext(): ManagementFollowKPISaleContextType {
    return useContext(ManagementFollowKPISaleContext)
}

export const ManagementFollowKPISaleProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementFollowKPISaleContext()


    return <ManagementFollowKPISaleContext.Provider value={data}>
        {children}
    </ManagementFollowKPISaleContext.Provider>
})

const useProviderManagementFollowKPISaleContext = (): ManagementFollowKPISaleContextType => {
    const [filter, setFilter] = React.useState<FilterManagementFollowKPISaleType>(new FilterManagementFollowKPISaleType())
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [criterias, setCriterias] = React.useState<CriteriaKPIModel[]>([]);

    React.useEffect(() => {
        KPI_API.getCriterias().then(res => {
            if (res.Status) {
                setCriterias(res.Data.data.sort((a, b) => a.id - b.id))
            }
        })
    }, [])
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }

    return {
        filter,
        setFilter,
        isRefreshing,
        onRefresh,
        criterias,
    }
}
