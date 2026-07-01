import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { ExportWarehouseModelExtend } from '../../../based/servers'
import { EXCULDE_REFERENCES_TO_EXPORT_BILL, INVENTORY_EXPORT_STATUS, REFERENCE_SUBTAB } from '../../../models'
import { ExportWareHouseTransferUsecase } from '../usecase/export-warehouse-case'
import { StatusFilterOrderType } from './OrderWarehouseListProvider'


export class MultipleSelectExportBillType extends IBaseContextType<ExportWarehouseModelExtend, FilterExportBillrType> {
}

export class FilterExportBillrType {
    reference_exculde?: EXCULDE_REFERENCES_TO_EXPORT_BILL = EXCULDE_REFERENCES_TO_EXPORT_BILL.REFERENCE_EXCULDE_IMPORT
    @observable status?: string = INVENTORY_EXPORT_STATUS.STATUS_FINISHED.toString()
    @observable include?: string = "items"
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterOrderType[] = [{
        type: StatusSortWarehouse.created_at,
        start: moment().startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    },
    {
        type: StatusSortWarehouse.callback_at,
        start: moment().add('year', -2).format('DD-MM-YYYY'),
        end: moment().add('year', 2).format('DD-MM-YYYY'),
        typeTime: TYPE_DATE.ALL
    },
    ];
    @observable reference_subtab?: REFERENCE_SUBTAB;
    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild
    toWarehouseId?: number;
    shipByUserId?: number
}

export const MultipleSelectExportBillContext = React.createContext<MultipleSelectExportBillType | null>(null)

const MultipleSelectExportBillProvider = observer(({ children, toWarehouseId, shipByUserId }: IProviderProps) => {
    const context = useBaseContextProvider<FilterExportBillrType, ExportWarehouseModelExtend>(
        new FilterExportBillrType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterExportBillrType,
        index,
        pageSize
    ): Promise<{ count: number; list: ExportWarehouseModelExtend[]; offset: number }> {
        const useCase = new ExportWareHouseTransferUsecase()
        if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
        }
        else {
            filter[filter.types[1].type] = undefined;
        }

        return await useCase.fetchInternal(
            {
                ...filter,
                [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
                transfer_to_warehouse_id: toWarehouseId ? toWarehouseId : null,
                ship_by_user_id: shipByUserId ? shipByUserId : null
            },
            index,
            pageSize
        )
    }

    return <MultipleSelectExportBillContext.Provider value={{
        ...context,
    }}>
        {children}
    </MultipleSelectExportBillContext.Provider>
})
export { MultipleSelectExportBillProvider }

