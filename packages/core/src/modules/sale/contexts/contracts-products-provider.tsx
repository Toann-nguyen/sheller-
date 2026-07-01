import { observer } from "mobx-react";
import React, { useContext } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { IProduct, ProductInContractModel } from "../../../based/servers";
import { useCreateContractssContext } from "./create-contracts-context";

export class ContractsProductsContextType extends IBaseContextLocalType<any> {
}

interface IProviderProps {
    children: React.ReactNode
    data?: any[];
}

export function useProductContractsContext(): ContractsProductsContextType {
    return useContext(ContractsProductsContext) as ContractsProductsContextType;
}

export const ContractsProductsContext = React.createContext<ContractsProductsContextType | null>(null)
const ContractsProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<any, any>(data || [])
    const contextCreate = useCreateContractssContext();

    const addProductToContract = (products: IProduct[]) => {
        products.forEach((pro) => {
            let newProduct = Object.assign(new ProductInContractModel(), pro)
            if (pro.counting_units) {
                newProduct.expected_quantity[0].unit = pro.counting_units[0]
                newProduct.expected_quantity[0].price = pro.price_settings?.find(el => el.customer_group_id == contextCreate.data?.customer_group_id)?.price
            }
            let itemExits = contextCreate.data?.product_list?.find(it => it.id == newProduct.id)
            if (!itemExits) {
                contextCreate.data!.product_list = [...contextCreate.data.product_list || [], newProduct]
            }
        })
    }

    const removeProductItem = (item: ProductInContractModel) => {

    }

    return <ContractsProductsContext.Provider
        value={{
            ...context,
        }}>
        {children}
    </ContractsProductsContext.Provider>
})
export { ContractsProductsProvider };

