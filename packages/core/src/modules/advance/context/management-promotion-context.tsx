import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { PackingWarehouseModel } from '../../../models'

export class ManagementPromotionStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementPromotionContextType {
    filter?: FilterManagementPromotionType;
    itemUpdate?: PackingWarehouseModel;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
}

export class FilterManagementPromotionType {
    @observable start?: moment.Moment = moment().startOf("week");
    @observable end?: moment.Moment = moment().endOf("week");
    @observable type?: any;
    @observable types: ManagementPromotionStatusFilterType[] = [{
        type: StatusSortWarehouse.created_at,
        start: moment().startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    }]

    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementPromotionContext = React.createContext<ManagementPromotionContextType>(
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

export function useManagementPromotionContext(): ManagementPromotionContextType {
    return useContext(ManagementPromotionContext)
}

export const ManagementPromotionProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementPromotionContext()


    return <ManagementPromotionContext.Provider value={data}>
        {children}
    </ManagementPromotionContext.Provider>
})

const useProviderManagementPromotionContext = (): ManagementPromotionContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<PackingWarehouseModel>()
    const [filter, setFilter] = React.useState<FilterManagementPromotionType>(new FilterManagementPromotionType())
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
