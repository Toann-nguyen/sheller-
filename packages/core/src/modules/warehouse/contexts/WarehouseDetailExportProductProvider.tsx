import { observer } from "mobx-react";
import React, { useContext } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { ExtenSaleOrderItem, IOrder, PackageExport, ProductExportExtends, WarehouseExportPackingExtend, WarehouseResquestPackingExtend, WarehouseTransferModelExtend } from "../../../based/servers";

export class WarehouseDetailExportProductsContextType extends IBaseContextLocalType<ProductExportExtends> {
}

interface IProviderProps {
    children: React.ReactChild
    detail?: ProductExportExtends[] | IOrder[] | ExtenSaleOrderItem[] | WarehouseTransferModelExtend[] | PackageExport[] | WarehouseResquestPackingExtend[] | WarehouseExportPackingExtend[];
}

export function useProductDetailExportWarehoueContext(): WarehouseDetailExportProductsContextType {
    return useContext(WarehouseDetailExportProductsContext) as WarehouseDetailExportProductsContextType;
}

export const WarehouseDetailExportProductsContext = React.createContext<WarehouseDetailExportProductsContextType | null>(null)
const WarehouseDetailExportProductsProvider = observer(({ children, detail }: IProviderProps) => {
    const context = useBaseContextLocalProvider<ProductExportExtends | PackageExport, any>(detail || [])

    return <WarehouseDetailExportProductsContext.Provider
        value={{
            ...context,
        
        }}>
        {children}
    </WarehouseDetailExportProductsContext.Provider>
})
export { WarehouseDetailExportProductsProvider };

