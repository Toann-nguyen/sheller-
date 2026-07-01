import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { IOrder } from '../../../based/servers'
import { REFERENCE_EXCULDE } from '../../../models'
import { OrderListUseCase } from '../usecase'

class StatusFilterOrderType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class MultipleSelectOrderType extends IBaseContextType<IOrder, FilterListOrderType> {
}

export class FilterListOrderType {
    @observable reference_exculde?: REFERENCE_EXCULDE = REFERENCE_EXCULDE.REFERENCE_EXCULDE_IMPORT
    @observable include?: string = "sales_order_items"
    @observable customer_id?: number = undefined
    @observable lead_id?: number = undefined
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
    customer_id?: number
    lead_id?: number
}

export const MultipleSelectOrderContext = React.createContext<MultipleSelectOrderType | null>(null)

const MultipleSelectOrderProvider = observer(({ children, customer_id, lead_id }: IProviderProps) => {
    const context = useBaseContextProvider<FilterListOrderType, IOrder>(
        new FilterListOrderType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterListOrderType,
        index,
        pageSize
    ): Promise<{ count: number; list: IOrder[]; offset: number }> {
        const useCase = new OrderListUseCase()

        if (customer_id) {
            filter.customer_id = customer_id
        }
        if (lead_id) {
            filter.lead_id = lead_id
        }

        return await useCase.fetchInternal(
            {
                ...filter,
                // [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
            },
            index,
            pageSize
        )
    }

    return <MultipleSelectOrderContext.Provider value={{
        ...context,
    }}>
        {children}
    </MultipleSelectOrderContext.Provider>
})
export { MultipleSelectOrderProvider }

