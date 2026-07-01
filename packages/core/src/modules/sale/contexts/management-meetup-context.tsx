import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortContact, TYPE_DATE } from '../../../based/assets'


export class ManagementMeetupStatusFilterType {
    @observable type!: StatusSortContact;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementMeetupContextType {
    filter?: FilterManagementMeetupType;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    isAdd?: boolean;
    setAdd!: (value: boolean) => void;
}

export class FilterManagementMeetupType {
    @observable start?: moment.Moment = moment().startOf("month");
    @observable end?: moment.Moment = moment().endOf("month");
    @observable type?: any;
    @observable types: ManagementMeetupStatusFilterType[] = [{
        type: StatusSortContact.created_at,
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

export const ManagementMeetupContext = React.createContext<ManagementMeetupContextType>(
    {
        filter: undefined,
        onRefresh: () => { },
        isRefreshing: undefined,
        isAdd: undefined,
        setAdd: () => { }
    }
)

export function useManagementMeetupContext(): ManagementMeetupContextType {
    return useContext(ManagementMeetupContext)
}

export const ManagementMeetupProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementMeetupContext()


    return <ManagementMeetupContext.Provider value={data}>
        {children}
    </ManagementMeetupContext.Provider>
})

const useProviderManagementMeetupContext = (): ManagementMeetupContextType => {
    const [filter, setFilter] = React.useState<FilterManagementMeetupType>(new FilterManagementMeetupType())
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const [isAdd, setAdd] = React.useState<boolean>(false)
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
        isAdd,
        setAdd
    }
}
