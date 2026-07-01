import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { ORDER_WAREHOUSE_STATUS } from '../../../based/servers'
import { EXCULDE_REFERENCES_TO_ORDER_BILL, OrderWarehouseModel } from '../../../models'
import { OrderWarehouseListUseCase } from '../usecase'
import { StatusFilterOrderType } from './OrderWarehouseListProvider'



export class MutipleSelectPurchaseOrderType extends IBaseContextType<OrderWarehouseModel, FilterPurchaseSelectOrderType> {
}

export class FilterPurchaseSelectOrderType {
    @observable status?: string = ORDER_WAREHOUSE_STATUS.STATUS_FINISHED.toString()
    @observable reference_exculde?: number = EXCULDE_REFERENCES_TO_ORDER_BILL.REFERENCE_EXCULDE_IMPORT
    @observable include?: string = "products"
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterOrderType[] = [{
        type: StatusSortWarehouse.created_at,
        start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    },
    {
        type: StatusSortWarehouse.callback_at,
        start: moment().add('year', -2).format('DD-MM-YYYY'),
        end: moment().add('year', 2).format('DD-MM-YYYY'),
        typeTime: TYPE_DATE.ALL
    },
    ]
    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const MutipleSelectPurchaseOrderConctext = React.createContext<MutipleSelectPurchaseOrderType | null>(null)

const MutipleSelectPurchaseOrderProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterPurchaseSelectOrderType, OrderWarehouseModel>(
        new FilterPurchaseSelectOrderType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterPurchaseSelectOrderType,
        index,
        pageSize
    ): Promise<{ count: number; list: OrderWarehouseModel[]; offset: number }> {
        const uc = new OrderWarehouseListUseCase()
        if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
        }
        else {
            filter[filter.types[1].type] = undefined;
        }

        return await uc.fetchInternal(
            {
                ...filter,
                [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
                reference_exculde: 1,
            },
            index,
            pageSize
        )
    }

    return <MutipleSelectPurchaseOrderConctext.Provider value={{
        ...context,
    }}>
        {children}
    </MutipleSelectPurchaseOrderConctext.Provider>
})
export { MutipleSelectPurchaseOrderProvider }

