import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { PackingWarehouseModelExtend } from '../../../based/servers'
import { PACKING_WAREHOUSE_STATUS, WAREHOUSE_PACKING_TYPE } from '../../../models'
import { WarehousePackingBill } from '../usecase'
import { StatusFilterOrderType } from './OrderWarehouseListProvider'


export class MultipleSelectPackingBillType extends IBaseContextType<PackingWarehouseModelExtend, FilterPackingBillrType> {
}

export class FilterPackingBillrType {
    @observable reason_type: WAREHOUSE_PACKING_TYPE = WAREHOUSE_PACKING_TYPE.ORDER;
    @observable status?: number = PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED;
    @observable include?: string = "packages,groups_bundles"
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

export const MultipleSelectPackingBillContext = React.createContext<MultipleSelectPackingBillType | null>(null)

const MultipleSelectPackingBillProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterPackingBillrType, PackingWarehouseModelExtend>(
        new FilterPackingBillrType(),
        request
    )

    React.useEffect(() => {
        // context.onRefresh()
    }, [])

    async function request(
        filter: FilterPackingBillrType,
        index,
        pageSize
    ): Promise<{ count: number; list: PackingWarehouseModelExtend[]; offset: number }> {
        const useCase = new WarehousePackingBill()
        if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
        }
        else {
            filter[filter.types[1].type] = undefined;
        }

        return await useCase.fetchInternal(
            {
                ...filter,
                status: PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED,
                [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
            },
            index,
            pageSize
        )
    }

    return <MultipleSelectPackingBillContext.Provider value={{
        ...context,
    }}>
        {children}
    </MultipleSelectPackingBillContext.Provider>
})
export { MultipleSelectPackingBillProvider }

