import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";

class ProuductViewSimpleDetailType extends IBaseContextLocalType<any> {
}

interface IProviderProps<T> {
    children: React.ReactNode
    data?: T[]
}

export const ProductViewSimpleDetailContext = React.createContext<ProuductViewSimpleDetailType | null>(null)
const ProductViewSimpleDetailProvider = observer(<T,>({ children, data }: IProviderProps<T>) => {
    const context = useBaseContextLocalProvider<T, any>(data || [])
    return <ProductViewSimpleDetailContext.Provider
        value={{
            ...context,
        }}>
        {children}
    </ProductViewSimpleDetailContext.Provider>
})
export { ProductViewSimpleDetailProvider };

