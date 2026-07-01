import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusSortProductList, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context'
import { CategoryInfo, IProduct } from '../../../based/servers'
import { ProductListsUseCase } from '../../product'

export class StatusProductFilterType {
    @observable type!: StatusSortProductList;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ProductListingsAgentContextType extends IBaseContextType<IProduct, FilterProductListingsAgentType> {
    categorySelect?: CategoryInfo;
    setCategorySelect!: (category: any) => void
}

export class FilterProductListingsAgentType extends IContextFilter {
    @observable is_active?: string[] = ["0", "1"];
    @observable sort?: string = '-' + StatusSortProductList.created_at // "+"/"-" +  StatusSortContact
    @observable has_price?: number = undefined;
    @observable category_ids?: number = undefined
    // @observable types: StatusProductFilterType[] = [{
    //     type: StatusSortProductList.created_at,
    //     start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
    //     end: moment().endOf('month').format('DD-MM-YYYY'),
    // },
    // {
    //     type: StatusSortProductList.callback_at,
    //     start: moment().add('year', -2).format('DD-MM-YYYY'),
    //     end: moment().add('year', 2).format('DD-MM-YYYY'),
    //     typeTime: TYPE_DATE.ALL
    // },
    // ]
    constructor() {
        super()
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode;
    has_price?: number;
}

export const ProductListingsAgentContext = React.createContext<ProductListingsAgentContextType | null>(null)
export function useProductListingsAgentContext(): ProductListingsAgentContextType {
    const context = React.useContext(ProductListingsAgentContext)
    if (!context) {
        throw new Error('useProductListingsAgentContext must be used within a ProductListingsAgentProvider')
    }
    return context
}
const ProductListingsAgentProvider = observer(({ children, has_price }: IProviderProps) => {
    const [categorySelect, setCategorySelect] = React.useState<CategoryInfo>()
    const context = useBaseContextProvider<FilterProductListingsAgentType, IProduct>(
        new FilterProductListingsAgentType(),
        request
    )
    React.useEffect(() => {
        context.setGrid(true)
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterProductListingsAgentType,
        index,
        pageSize
    ): Promise<{ count: number; list: IProduct[]; offset: number }> {
        const uc = new ProductListsUseCase()
        // if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
        //     filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
        // }
        // else {
        //     filter[filter.types[1].type] = undefined;
        // }
        if (has_price) {
            filter.has_price = has_price
        }


        return await uc.fetchInternal(
            {
                ...filter,
                include: "children",
                is_not_variant: 1,
                is_active: filter.is_active?.join(","),
                // type: "bundle,simple,group"
                // [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
            },
            index,
            pageSize
        )
    }

    return <ProductListingsAgentContext.Provider value={{
        ...context,
        categorySelect,
        setCategorySelect

    }}>{children}</ProductListingsAgentContext.Provider>
})
export { ProductListingsAgentProvider }

