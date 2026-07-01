import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { IProduct, ProductInContractModel } from "../../../based/servers";
import { useEditDetailOrderContext } from "./edit-order-detail-context";

export class EditOrderProductsContextType extends IBaseContextLocalType<any> {
    addProductItem!: (items: IProduct[]) => void;
    removeProductItem!: (value: ProductInContractModel) => void;
}

interface IProviderProps {
    children: React.ReactNode
    data?: any[];
}

export const EditOrderProductsContext = React.createContext<EditOrderProductsContextType | null>(null);

export const EditOrderProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<IProduct, any>(data || [])
    const contextCreate = useEditDetailOrderContext();

    const addProductItem = (products: IProduct[]) => {
        products.forEach((pro) => {
            let newProduct = Object.assign(new ProductInContractModel(), pro)
            if (pro.counting_units) {
                newProduct.expected_quantity[0].unit = pro.counting_units[0]
            }
            let itemExits = contextCreate.data?.product_list?.find(it => it.id == newProduct.id)
            if (!itemExits) {
                contextCreate.data!.product_list = [...contextCreate.data!.product_list || [], newProduct]
            }
        })
    }
    const removeProductItem = (item: ProductInContractModel) => {
    }


    return <EditOrderProductsContext.Provider
        value={{
            ...context,
            addProductItem,
            removeProductItem,
        }}>
        {children}
    </EditOrderProductsContext.Provider>
})