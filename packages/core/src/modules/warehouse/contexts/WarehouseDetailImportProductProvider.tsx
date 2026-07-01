import { observer } from "mobx-react";
import React, { useContext } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { ExportWarehouseModelExtend, OrderImportwahouseWidthSaleProduct, OrderWarehouseModelExtend, PackingWarehouseModelExtend } from "../../../based/servers";

export class WarehouseDetailImportProductsContextType extends IBaseContextLocalType<OrderWarehouseModelExtend | ExportWarehouseModelExtend | OrderImportwahouseWidthSaleProduct | PackingWarehouseModelExtend> {

}

interface IProviderProps {
    children: React.ReactNode
    data?: OrderWarehouseModelExtend[] | ExportWarehouseModelExtend[] | OrderImportwahouseWidthSaleProduct[] | PackingWarehouseModelExtend[];
}

export function useProductDetailImportWarehoueContext(): WarehouseDetailImportProductsContextType {
    return useContext(WarehouseDetailImportProductsContext) as WarehouseDetailImportProductsContextType;
}

export const WarehouseDetailImportProductsContext = React.createContext<WarehouseDetailImportProductsContextType | null>(null)
const WarehouseDetailImportProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<OrderWarehouseModelExtend | ExportWarehouseModelExtend | OrderImportwahouseWidthSaleProduct | PackingWarehouseModelExtend, any>(data || [])
 

    return <WarehouseDetailImportProductsContext.Provider
        value={{
            ...context,
   
        }}>
        {children}
    </WarehouseDetailImportProductsContext.Provider>
})
export { WarehouseDetailImportProductsProvider };

