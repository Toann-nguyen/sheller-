import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { ImportWarehouseModel } from '../../../models'
import { Warehouse2UseCase } from '../usecase'

class StatusFilterImportBillType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class MultipleSelectImportBillType extends IBaseContextType<ImportWarehouseModel, FilterListImportBillType> {
}

export class FilterListImportBillType {
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterImportBillType[] = [{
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

export const MultipleSelectImportBillContext = React.createContext<MultipleSelectImportBillType | null>(null)

const MultipleSelectImportBillProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterListImportBillType, ImportWarehouseModel>(
        new FilterListImportBillType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterListImportBillType,
        index,
        pageSize
    ): Promise<{ count: number; list: ImportWarehouseModel[]; offset: number }> {
        const useCase = new Warehouse2UseCase()
        // if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
        //     filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
        // }
        // else {
        //     filter[filter.types[1].type] = undefined;
        // }

        return await useCase.fetchInternal(
            {
                ...filter,
                // [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
            },
            index,
            pageSize
        )
    }

    return <MultipleSelectImportBillContext.Provider value={{
        ...context,
    }}>
        {children}
    </MultipleSelectImportBillContext.Provider>
})
export { MultipleSelectImportBillProvider }

