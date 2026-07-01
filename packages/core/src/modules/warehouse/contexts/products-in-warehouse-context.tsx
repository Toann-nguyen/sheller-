import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusWarehouse } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { IWarehouseAddress } from '../../../models'
import { ListProductInWarehousesUseCase } from '../usecase/list-product-in-warehouses-usecase'

export class ProductsInWarehouseContextType extends IBaseContextType<IWarehouseAddress, FilterProductsInWarehouseType> {
    warehouseId?: number;
}

export class FilterProductsInWarehouseType {
    @observable is_active?: number = 1;
    @observable is_service?: number = 0;
    @observable sort?: string = '-' + StatusWarehouse.name;
    @observable warehouse_ids?: string = undefined

    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild;
    warehouseId: number;
}

export const ProductsInWarehouseContext = React.createContext<ProductsInWarehouseContextType | null>(null)
const ProductsInWarehouseProvider = observer(({ children, warehouseId }: IProviderProps) => {
    const context = useBaseContextProvider<FilterProductsInWarehouseType, IWarehouseAddress>(
        new FilterProductsInWarehouseType(),
        request
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterProductsInWarehouseType,
        index,
        pageSize,
    ): Promise<{ count: number; list: IWarehouseAddress[]; offset: number }> {
        const uc = new ListProductInWarehousesUseCase()
        let filterParam = filter;
        if (warehouseId !== 0) {
            filterParam.warehouse_ids = String(warehouseId);
        }
        return await uc.process(
            { ...filter, ...filterParam },
            index,
            pageSize
        )
    }

    return <ProductsInWarehouseContext.Provider value={{
        ...context,
        warehouseId: warehouseId,
    }}>
        {children}
    </ProductsInWarehouseContext.Provider>
})
export { ProductsInWarehouseProvider }

