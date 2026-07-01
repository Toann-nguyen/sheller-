import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";

export class ProductInQuotationSheetType extends IBaseContextLocalType<any> {
}

interface IProviderProps {
    children: React.ReactNode
    data?: any[];
}

export const ProductInQuotationSheetContext = React.createContext<ProductInQuotationSheetType | null>(null)
const ProductInQuotationSheetProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<any, any>(data || [])

    return <ProductInQuotationSheetContext.Provider
        value={{
            ...context,
        }}>
        {children}
    </ProductInQuotationSheetContext.Provider>
})
export { ProductInQuotationSheetProvider };

