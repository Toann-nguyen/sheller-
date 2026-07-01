import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'


export class ManagementApproveCareOfflineType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementApproveCareOfflineContactContextType {
    filter?: ManagementApproveCareOfflineContactType;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class ManagementApproveCareOfflineContactType {
    @observable start?: moment.Moment = moment().startOf("week");
    @observable end?: moment.Moment = moment().endOf("week");
    @observable type?: any;
    @observable types: ManagementApproveCareOfflineType[] = [{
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

export const ManagementApproveCareOfflineContactContext = React.createContext<ManagementApproveCareOfflineContactContextType>(
    {
        filter: undefined,
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementApproveCareOfflineContactContext(): ManagementApproveCareOfflineContactContextType {
    return useContext(ManagementApproveCareOfflineContactContext)
}

export const ManagementApproveCareOfflineContactProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementApproveCareOfflineContactContext()


    return <ManagementApproveCareOfflineContactContext.Provider value={data}>
        {children}
    </ManagementApproveCareOfflineContactContext.Provider>
})

const useProviderManagementApproveCareOfflineContactContext = (): ManagementApproveCareOfflineContactContextType => {
    const [filter, setFilter] = React.useState<ManagementApproveCareOfflineContactType>(new ManagementApproveCareOfflineContactType())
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
