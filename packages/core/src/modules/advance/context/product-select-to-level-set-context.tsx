import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusSortProductList } from '../../../based/assets'
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context'
import { IProduct } from '../../../based/servers'
import { ListProductInLevelSetUsecase } from '../usecase'
import { useCreateContactStatusLevelSetContext } from './create-contact-status-level-set-provider'

// class StatusProductFilterType {
//     @observable type!: StatusSortProductList;
//     @observable start?: string;
//     @observable end?: string;
//     @observable typeTime?: TYPE_DATE;
//     constructor() {
//         makeObservable(this);
//     }
// }

export class ProductInLevelSetsContextType extends IBaseContextType<IProduct, FilterProductInLevelSetsType> {

}

class FilterProductInLevelSetsType extends IContextFilter {
    @observable sort?: string = '-' + StatusSortProductList.created_at
    @observable category_ids?: number = undefined
    @observable id?: string = ''
    constructor() {
        super()
        makeObservable(this)
    }
}

interface IProviderProps {
    category_ids?: number
    children: React.ReactChild;
}

export const ProductInLevelSetsContext = React.createContext<ProductInLevelSetsContextType | null>(null)
const ProductInLevelSetsProvider = observer(({ children, category_ids }: IProviderProps) => {
    const { data } = useCreateContactStatusLevelSetContext()
    const context = useBaseContextProvider<FilterProductInLevelSetsType, IProduct>(
        new FilterProductInLevelSetsType(),
        request
    )

    async function request(
        filter: FilterProductInLevelSetsType,
        index,
        pageSize
    ): Promise<{ count: number; list: IProduct[]; offset: number }> {
        const uc = new ListProductInLevelSetUsecase()

        const newFilter = JSON.parse(JSON.stringify(filter));
        newFilter.category_ids = data.categoriesId ? data.categoriesId : "null"
        // newFilter.id = product_ids ? product_ids.toString() : ""

        return await uc.fetchInternal(
            {
                ...newFilter
                // is_not_variant: 1,
                // id: product_ids ? product_ids.toString() : "",
                // category_ids: category_ids
                // include: "children",
                // type: "bundle,simple,group"
            },
            index,
            pageSize
        )
    }

    React.useEffect(() => {
        context.onRefresh()
    }, [data.categoriesId])

    return <ProductInLevelSetsContext.Provider value={{ ...context }}>{children}</ProductInLevelSetsContext.Provider>
})
export { ProductInLevelSetsProvider }

