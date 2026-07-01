import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { KPI_API } from '../../../based/servers'
import { CriteriaKPIModel } from '../../../models'

export class ManagementReportKPISaleStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementReportKPISaleContextType {
    filter?: FilterManagementReportKPISaleType;
    setFilter!: (value) => void
    onRefresh!: () => void;
    isRefreshing?: boolean;
    criterias!: any[];
}

export class FilterManagementReportKPISaleType {
    @observable start?: string = moment().startOf('month').format('YYYY-MM-DD')
    @observable end?: string = moment().endOf('month').format('YYYY-MM-DD')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManagementReportKPISaleContext = React.createContext<ManagementReportKPISaleContextType>(
    {
        filter: undefined,
        setFilter: (value) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        criterias: []
    }
)

export function useManagementReportKPISaleContext(): ManagementReportKPISaleContextType {
    return useContext(ManagementReportKPISaleContext)
}

export const ManagementReportKPISaleProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementReportKPISaleContext()


    return <ManagementReportKPISaleContext.Provider value={data}>
        {children}
    </ManagementReportKPISaleContext.Provider>
})

const useProviderManagementReportKPISaleContext = (): ManagementReportKPISaleContextType => {
    const [filter, setFilter] = React.useState<FilterManagementReportKPISaleType>(new FilterManagementReportKPISaleType())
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
