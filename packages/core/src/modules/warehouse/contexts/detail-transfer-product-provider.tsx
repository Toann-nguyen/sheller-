import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { PackageModelExtend } from "../../../based/servers";
import { ITranderProduct } from "../../../based/servers/params/transfer.param";

export class DetailTransferProductContextType extends IBaseContextLocalType<ITranderProduct | PackageModelExtend> {
}

interface IProviderProps {
    children: React.ReactChild
    data?: ITranderProduct[] | PackageModelExtend[]
}

export const DetailTransferProductContext = React.createContext<DetailTransferProductContextType | null>(null)
const DetailTransferProductProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<ITranderProduct | PackageModelExtend, any>(data || [])
   
    return <DetailTransferProductContext.Provider
        value={{
            ...context,
        }}>
        {children}
    </DetailTransferProductContext.Provider>
})
export { DetailTransferProductProvider };

