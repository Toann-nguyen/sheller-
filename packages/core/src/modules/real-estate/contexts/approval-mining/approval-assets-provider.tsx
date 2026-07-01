import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../../based/context";
import { WrappingDataMiningApprosalModel } from "../../../../models";

export class ApprovalAssetsContextType extends IBaseContextLocalType<any> {
}

interface IProviderProps {
    children: React.ReactNode
    data?:  WrappingDataMiningApprosalModel[]
}

export const ApprovalAssetsConctext = React.createContext<ApprovalAssetsContextType | null>(null)
const ApprovalAssetsProvider = observer(({ children, data }: IProviderProps) => {

    const context = useBaseContextLocalProvider<WrappingDataMiningApprosalModel, any>(data || [])

    return <ApprovalAssetsConctext.Provider
        value={{
            ...context,
        }}>
        {children}
    </ApprovalAssetsConctext.Provider>
})
export { ApprovalAssetsProvider };

