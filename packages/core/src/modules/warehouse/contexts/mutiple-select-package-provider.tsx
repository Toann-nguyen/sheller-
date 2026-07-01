import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { PackageExport, PackageWarehouseModelExtend } from '../../../based/servers'
import { WarehousePackageUseCase } from '../usecase/warehouse-package'

class StatusFilterPackageType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class MultipleSelectPackageType extends IBaseContextType<PackageWarehouseModelExtend | PackageExport, FilterListPackageType> {
}

export class FilterListPackageType {
    @observable include?: string = "sales_Package_items"
    @observable status?: number = 3
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterPackageType[] = [{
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

export const MultipleSelectPackageContext = React.createContext<MultipleSelectPackageType | null>(null)

export const useMutipleSelectPackage = (): MultipleSelectPackageType => {
    return React.useContext(MultipleSelectPackageContext) as MultipleSelectPackageType
}

const MultipleSelectPackageProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterListPackageType, PackageWarehouseModelExtend | PackageExport>(
        new FilterListPackageType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterListPackageType,
        index,
        pageSize
    ): Promise<{ count: number; list: (PackageWarehouseModelExtend | PackageExport)[]; offset: number }> {
        const useCase = new WarehousePackageUseCase()
        if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
        }
        else {
            filter[filter.types[1].type] = undefined;
        }

        return await useCase.fetcPackageh(
            {
                ...filter,
                [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
            },
            index,
            pageSize
        )
    }

    return <MultipleSelectPackageContext.Provider value={{
        ...context,
    }}>
        {children}
    </MultipleSelectPackageContext.Provider>
})
export { MultipleSelectPackageProvider }

