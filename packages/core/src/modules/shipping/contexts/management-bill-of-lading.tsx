import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { BillOfLadingModel } from '../../../based/servers/params/bill-of-lading.param'


export class ManagementBillOfLadingContextType {
    dataBillOfLading!: BillOfLadingModel
    filter?: FilterManagementBillOfLadingType;
    itemUpdate?: any;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementBillOfLadingType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementBillOfLadingContext = React.createContext<ManagementBillOfLadingContextType>(
    {
        dataBillOfLading: new BillOfLadingModel(),
        filter: undefined,
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined
    }
)

export function useManagementBillOfLadingContext(): ManagementBillOfLadingContextType {
    return useContext(ManagementBillOfLadingContext)
}

export const ManagementBillOfLadingProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementBillOfLadingContext()


    return <ManagementBillOfLadingContext.Provider value={data}>
        {children}
    </ManagementBillOfLadingContext.Provider>
})

const useProviderManagementBillOfLadingContext = (): ManagementBillOfLadingContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<any>()
    const [dataBillOfLading, setDataBillOfLading] = React.useState<BillOfLadingModel>(new BillOfLadingModel())
    const [filter, setFilter] = React.useState<FilterManagementBillOfLadingType>(new FilterManagementBillOfLadingType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }
    return {
        dataBillOfLading,
        filter,
        itemUpdate,
        setItemUpdate,
        isCreateOrUpdate,
        setCreateOrUpdate,
        onRefresh,
        isRefreshing,
    }
}
