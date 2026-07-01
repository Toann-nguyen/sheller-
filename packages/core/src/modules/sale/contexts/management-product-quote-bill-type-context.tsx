import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { ProductPriceQuoteModel } from '../../../models'

export class managProductQuoteBillTypesContextType {
    filter?: FiltermanagProductQuoteBillTypesType;
    itemUpdate?: ProductPriceQuoteModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FiltermanagProductQuoteBillTypesType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const managProductQuoteBillTypesContext = React.createContext<managProductQuoteBillTypesContextType>(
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

export function useManageProductQuoteBillTypesContext(): managProductQuoteBillTypesContextType {
    return useContext(managProductQuoteBillTypesContext)
}

export const ManageProductQuoteBillTypesProvider = observer(({ children }: IProviderProps) => {
    const data = useBaseProvider()


    return <managProductQuoteBillTypesContext.Provider value={data}>
        {children}
    </managProductQuoteBillTypesContext.Provider>
})

const useBaseProvider = (): managProductQuoteBillTypesContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<ProductPriceQuoteModel>()
    const [filter, setFilter] = React.useState<FiltermanagProductQuoteBillTypesType>(new FiltermanagProductQuoteBillTypesType())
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
