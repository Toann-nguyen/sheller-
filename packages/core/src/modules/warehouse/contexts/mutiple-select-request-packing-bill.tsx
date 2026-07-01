import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { EXCLUDE_REFERENCE_TO_PACKING_REQUEST_SLIP, PACKING_REQUIREMENTS_WAREHOUSE_STATUS, PackingRequirementsWarehouseModel, REASON_PACKING_REQUIREMENTS_TYPE } from '../../../models'
import { WarehousePackingRequirementsUseCase } from '../usecase/warehouse-packing-requirements-usecase'
import { useCreateExportWarehousesContext } from './create-export-warehouse-context'


export class MutipleSelectRequestPackingBillType extends IBaseContextType<PackingRequirementsWarehouseModel, FilterMutipleSelectRequetPackingType> {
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

export class FilterMutipleSelectRequetPackingType {
    @observable status?: PACKING_REQUIREMENTS_WAREHOUSE_STATUS = PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_ACCEPTED
    @observable reference_exculde?: EXCLUDE_REFERENCE_TO_PACKING_REQUEST_SLIP = EXCLUDE_REFERENCE_TO_PACKING_REQUEST_SLIP.REFERENCE_EXCULDE_EXPORT
    @observable include?: string = "items"
    @observable reason_type?: REASON_PACKING_REQUIREMENTS_TYPE = undefined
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

export const MutipleSelectRequestPackingBillConctext = React.createContext<MutipleSelectRequestPackingBillType | null>(null)

const MutipleSelectRequestPackingBillProvider = observer(({ children }: IProviderProps) => {
    const { data } = useCreateExportWarehousesContext()
    const context = useBaseContextProvider<FilterMutipleSelectRequetPackingType, PackingRequirementsWarehouseModel>(
        new FilterMutipleSelectRequetPackingType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [context.filter.reason_type])

    async function request(
        filter: FilterMutipleSelectRequetPackingType,
        index,
        pageSize
    ): Promise<{ count: number; list: PackingRequirementsWarehouseModel[]; offset: number }> {
        const uc = new WarehousePackingRequirementsUseCase()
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

    return <MutipleSelectRequestPackingBillConctext.Provider value={{
        ...context,
    }}>
        {children}
    </MutipleSelectRequestPackingBillConctext.Provider>
})
export { MutipleSelectRequestPackingBillProvider }

