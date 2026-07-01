
import { computed, makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { ProductAPI } from '../../../based/servers'
import { WarehouseModel } from '../../../models'

export class DataWarehouseInProductModel {
    @observable start: string = moment().startOf('month').format('YYYY-MM-DD')
    @observable end: string = moment().endOf('month').format('YYYY-MM-DD')
    @observable warehouseId?: number = undefined
    @observable productId?: number = undefined
    @observable listWareHouseHistory?: WarehouseModel[] = undefined

    @computed get timeDayRangeRecent() {
        return `${this.end} - ${this.start}`
    }

    @computed get timeDayRangeRecentAmount() {
        const startDate = moment(this.start, 'YYYY-MM-DD');
        const endDate = moment(this.end, 'YYYY-MM-DD');
        return endDate.diff(startDate, 'days');
    }

    constructor() {
        makeObservable(this);
    }
}

export interface DataWarehouseInProductModelType {
    data: DataWarehouseInProductModel
    isRefreshing?: boolean
    onRefresh: () => void
}

interface IProviderProps {
    children: React.ReactChild
}

export const DataWarehouseInProductContext = React.createContext<DataWarehouseInProductModelType>(
    {
        data: new DataWarehouseInProductModel(),
        onRefresh: () => { },
        isRefreshing: false
    }
)

export function useDataWarehouseInProductContext(): DataWarehouseInProductModelType {
    return useContext(DataWarehouseInProductContext)
}

export const DataWarehouseInProductContextProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagemeWarehousesContext()


    return <DataWarehouseInProductContext.Provider value={data}>
        {children}
    </DataWarehouseInProductContext.Provider>
})

const useProviderManagemeWarehousesContext = (): DataWarehouseInProductModelType => {
    const [data, setData] = React.useState(new DataWarehouseInProductModel())
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }

    React.useEffect(() => {
        getWareHouseHistory()
    }, [isRefreshing])


    const getWareHouseHistory = async () => {
        let params = {
            warehouse_id: data.warehouseId,
            product_id: data.productId
        }
        let resApi = await ProductAPI.getWarehouseHistory(params)
        if (resApi.Status) {
            data.listWareHouseHistory = resApi.Data.data
        }
    }

    return {
        data,
        onRefresh,
        isRefreshing,
    }
}
