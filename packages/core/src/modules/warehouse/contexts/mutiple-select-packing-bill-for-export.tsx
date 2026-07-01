import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { EXCLUDE_REFERENCE_TO_PACKING_BILL, PACKING_WAREHOUSE_STATUS, WAREHOUSE_PACKING_TYPE, WarehousePackingBillModel } from '../../../models'
import { WarehousePackingBill } from '../usecase'


export class MutipleSelectPackingBillForExportType extends IBaseContextType<WarehousePackingBillModel, FilterMutipleSelectPackingBillType> {
}

class StatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class FilterMutipleSelectPackingBillType {
    @observable status?: number[] = [PACKING_WAREHOUSE_STATUS.STATUS_NEW, PACKING_WAREHOUSE_STATUS.STATUS_PACK_CONFIGURATION]
    @observable reference_exculde?: EXCLUDE_REFERENCE_TO_PACKING_BILL = EXCLUDE_REFERENCE_TO_PACKING_BILL.REFERENCE_EXCULDE_EXPORT
    @observable include?: string = "groups_bundles"
    @observable reason_type?: WAREHOUSE_PACKING_TYPE = WAREHOUSE_PACKING_TYPE.ORDER
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterType[] = [{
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

export const MutipleSelectPackingBillForExportConctext = React.createContext<MutipleSelectPackingBillForExportType | null>(null)

const MutipleSelectPackingBillForExportProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterMutipleSelectPackingBillType, WarehousePackingBillModel>(
        new FilterMutipleSelectPackingBillType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [context.filter.reason_type])

    async function request(
        filter: FilterMutipleSelectPackingBillType,
        index,
        pageSize
    ): Promise<{ count: number; list: WarehousePackingBillModel[]; offset: number }> {
        const uc = new WarehousePackingBill()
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
            },
            index,
            pageSize
        )
    }

    return <MutipleSelectPackingBillForExportConctext.Provider value={{
        ...context,
    }}>
        {children}
    </MutipleSelectPackingBillForExportConctext.Provider>
})
export { MutipleSelectPackingBillForExportProvider }

