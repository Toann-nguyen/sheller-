import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { PackageWarehouseModelExtend } from '../../../based/servers'
import { SHIPPING_PROCESSING_TYPE } from '../../../models'
import { WarehousePackageTransportUsecase } from '../usecase'

class StatusFilterPackageTransportType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class MultipleSelectPackageTransportType extends IBaseContextType<PackageWarehouseModelExtend, FilterListPackageTransportType> {
}

export class FilterListPackageTransportType {
    @observable ship_vendor_code?: string = ""
    @observable warehouse_id?: number = undefined
    @observable status?: SHIPPING_PROCESSING_TYPE = SHIPPING_PROCESSING_TYPE.ROLLBACK
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterPackageTransportType[] = [{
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
    ship_vendor_code?: string
    warehouse_id?: number
}

export const MultipleSelectPackageTransportContext = React.createContext<MultipleSelectPackageTransportType | null>(null)

export const useMutipleSelectPackageTransport = (): MultipleSelectPackageTransportType => {
    return React.useContext(MultipleSelectPackageTransportContext) as MultipleSelectPackageTransportType
}

const MultipleSelectPackageTransportProvider = observer(({ children, ship_vendor_code, warehouse_id }: IProviderProps) => {
    const context = useBaseContextProvider<FilterListPackageTransportType, PackageWarehouseModelExtend>(
        new FilterListPackageTransportType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterListPackageTransportType,
        index,
        pageSize
    ): Promise<{ count: number; list: (PackageWarehouseModelExtend)[]; offset: number }> {
        const useCase = new WarehousePackageTransportUsecase()
        if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
        }
        else {
            filter[filter.types[1].type] = undefined;
        }
        if (warehouse_id) {
            filter.warehouse_id = warehouse_id
        }
        if (ship_vendor_code) {
            filter.ship_vendor_code = ship_vendor_code
        }

        return await useCase.fetchInternal(
            {
                ...filter,
                [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
            },
            index,
            pageSize
        )
    }

    return <MultipleSelectPackageTransportContext.Provider value={{
        ...context,
    }}>
        {children}
    </MultipleSelectPackageTransportContext.Provider>
})
export { MultipleSelectPackageTransportProvider }

