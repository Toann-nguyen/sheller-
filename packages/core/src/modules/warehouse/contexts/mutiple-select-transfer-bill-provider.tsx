import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import { createContext, useEffect } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { EXCLUDE_REFERENCE_TO_TRANSFER_REQUEST, TRANSFER_STATUS, TRANSFER_TYPE, TransferModel } from '../../../models'
import { TransferUsecase } from '../usecase/transfer-usecase'
import { useCreateExportWarehousesContext } from './create-export-warehouse-context'

class StatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class MutipleSelectTransferBillType extends IBaseContextType<TransferModel, FilterPurchaseSelectMutipleTransferType> {
}

export class FilterPurchaseSelectMutipleTransferType {

    @observable status?: TRANSFER_STATUS = TRANSFER_STATUS.STATUS_ACCEPTED
    @observable reference_exculde?: EXCLUDE_REFERENCE_TO_TRANSFER_REQUEST = EXCLUDE_REFERENCE_TO_TRANSFER_REQUEST.REFERENCE_EXCULDE_EXPORT
    @observable from_warehouse_id?: number = undefined
    @observable to_warehouse_id?: number = undefined
    @observable include?: string = "items"
    @observable reason_type?: TRANSFER_TYPE = undefined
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

export const MutipleSelectTransferBillConctext = createContext<MutipleSelectTransferBillType | null>(null)

const MutipleSelectTransferBillProvider = observer(({ children }: IProviderProps) => {
    const { data } = useCreateExportWarehousesContext()
    const context = useBaseContextProvider<FilterPurchaseSelectMutipleTransferType, TransferModel>(
        new FilterPurchaseSelectMutipleTransferType(),
        request
    )

    useEffect(() => {
        context.onRefresh()
    }, [context.filter.reason_type])

    async function request(
        filter: FilterPurchaseSelectMutipleTransferType,
        index,
        pageSize
    ): Promise<{ count: number; list: TransferModel[]; offset: number }> {
        const uc = new TransferUsecase()
        if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
        }
        else {
            filter[filter.types[1].type] = undefined;
        }

        return await uc.fetchInternal(
            {
                ...filter,
                from_warehouse_id: data.warehouse.id,
                to_warehouse_id: data.warehouse_import?.id,
                [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
            },
            index,
            pageSize
        )
    }

    return <MutipleSelectTransferBillConctext.Provider value={{
        ...context,
    }}>
        {children}
    </MutipleSelectTransferBillConctext.Provider>
})
export { MutipleSelectTransferBillProvider }

