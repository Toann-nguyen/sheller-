import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortProductList, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context'
import { IProduct } from '../../../based/servers'
import { ListProductUsecase } from '../usecase'

class StatusFilterProductType {
    @observable type!: StatusSortProductList;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class MultipleSelectProductType extends IBaseContextType<IProduct, FilterListProductType> {
}

export class FilterListProductType extends IContextFilter {
    @observable sort?: string = '-' + StatusSortProductList.created_at // "+"/"-" +  StatusSortContact
    @observable category_ids?: number = undefined
    @observable is_saleable: number = 1
    @observable types: StatusFilterProductType[] = [{
        type: StatusSortProductList.created_at,
        start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    },
    {
        type: StatusSortProductList.callback_at,
        start: moment().add('year', -2).format('DD-MM-YYYY'),
        end: moment().add('year', 2).format('DD-MM-YYYY'),
        typeTime: TYPE_DATE.ALL
    },
    ]
    constructor() {
        super()
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const MultipleSelectProductContext = React.createContext<MultipleSelectProductType | null>(null)

export const useMutipleSelectProduct = (): MultipleSelectProductType => {
    return React.useContext(MultipleSelectProductContext) as MultipleSelectProductType
}

const MultipleSelectProductProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterListProductType, IProduct>(
        new FilterListProductType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterListProductType,
        index,
        pageSize
    ): Promise<{ count: number; list: IProduct[]; offset: number }> {
        const useCase = new ListProductUsecase()

        return await useCase.fetchInternal(
            {
                ...filter,
                type: "bundle,group,simple",
            },
            index,
            pageSize
        )
    }

    return <MultipleSelectProductContext.Provider value={{
        ...context,
    }}>
        {children}
    </MultipleSelectProductContext.Provider>
})
export { MultipleSelectProductProvider }

