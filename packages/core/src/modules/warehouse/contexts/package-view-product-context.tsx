import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";

export class PackageViewProductContextType extends IBaseContextLocalType<any> {
}

interface IProviderProps {
    children: React.ReactNode
    data?: any[]
}

export const PackageViewProductConctext = React.createContext<PackageViewProductContextType | null>(null)
const PackageViewProductProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<any, any>(data || [])
    return <PackageViewProductConctext.Provider
        value={{
            ...context,
        }}>
        {children}
    </PackageViewProductConctext.Provider>
})
export { PackageViewProductProvider };

