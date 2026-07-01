import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { ComBoPackingSelected, NewProductPacking, PackingOrderExtends, PackingPackageModel, SaleOrderItemExtend } from "../../../based/servers";

export class WarehouseDetailPackingProductsContextType extends IBaseContextLocalType<PackingOrderExtends | PackingPackageModel> {;
}

interface IProviderProps {
    children: React.ReactNode
    data?: PackingOrderExtends[] | PackingPackageModel[] | ComBoPackingSelected[] | NewProductPacking[] | SaleOrderItemExtend[];
}

export const WarehouseDetailPackingProductsContext = React.createContext<WarehouseDetailPackingProductsContextType | null>(null)
const WarehouseDetailPackingProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<any, any>(data || [])

    return <WarehouseDetailPackingProductsContext.Provider
        value={{
            ...context,
            // data: dataProduct?.products || [],
        }}>
        {children}
    </WarehouseDetailPackingProductsContext.Provider>
})
export { WarehouseDetailPackingProductsProvider };

