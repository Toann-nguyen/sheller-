import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusSortProductPrice, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { IProduct, SettingPrintPrice } from '../../../based/servers'
import { ProductListsUseCase } from '../usecase'

class StatusProductPriceFilterType {
    @observable type!: StatusSortProductPrice;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ProductPriceSettingContextType extends IBaseContextType<IProduct, FilterProductPriceSettingType> {
    dataSettingPrintPrice?: SettingPrintPrice;
}

export class FilterProductPriceSettingType {
    @observable status?: string;
    @observable sort?: string = StatusSortProductPrice.high_low;
    @observable has_price?: number = 1
    include?: string = 'children'
    // @observable sort?: string = '-created_at';
    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ProductPriceSettingContext = React.createContext<ProductPriceSettingContextType | null>(null)

export function useProductPriceSettingContext(): ProductPriceSettingContextType {
    const context = React.useContext(ProductPriceSettingContext)
    if (!context) {
        throw new Error('useProductPriceSettingContext must be used within a ProductPriceSettingProvider')
    }
    return context
}

const ProductPriceSettingProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterProductPriceSettingType, IProduct>(
        new FilterProductPriceSettingType(),
        request
    )
    const [dataSettingPrintPrice, setDataSettingPrintPrice] = React.useState<SettingPrintPrice>(new SettingPrintPrice());
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterProductPriceSettingType,
        index,
        pageSize
    ): Promise<{ count: number; list: IProduct[]; offset: number }> {
        const uc = new ProductListsUseCase()

        return await uc.fetchInternal(
            {
                ...filter,
                is_not_variant: 1,
            },
            index,
            pageSize
        )
    }

    return <ProductPriceSettingContext.Provider value={{ ...context, dataSettingPrintPrice }}>{children}</ProductPriceSettingContext.Provider>
})
export { ProductPriceSettingProvider }

