import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { CreatePackingRequirementWarehouseModel, IProduct } from "../../../based/servers";

export class WarehouseDetailReqPackingProductsContextType extends IBaseContextLocalType<IProduct> {
}

interface IProviderProps {
    children: React.ReactNode
    data?: IProduct[] | CreatePackingRequirementWarehouseModel[];
}

export const WarehouseDetailReqPackingProductsContext = React.createContext<WarehouseDetailReqPackingProductsContextType | null>(null)
const WarehouseDetailReqPackingProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<any, any>(data || [])
    return <WarehouseDetailReqPackingProductsContext.Provider
        value={{
            ...context,
        }}>
        {children}
    </WarehouseDetailReqPackingProductsContext.Provider>
})
export { WarehouseDetailReqPackingProductsProvider };

