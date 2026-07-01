import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { CountingUnitModel, IProduct, ProductModel } from "../../../based/servers";
import { useCreateOrderWarehouseContext } from "./create-order-warehouse-context";

export class WarehouseOrderProductsContextType extends IBaseContextLocalType<IProduct> {
    addProductItem!: (value: ProductModel[]) => void;
    removeProductItem!: (value: ProductModel) => void;
}

interface IProviderProps {
    children: React.ReactNode
    data: ProductModel[];
}

export const WarehouseOrderProductsContext = React.createContext<WarehouseOrderProductsContextType | null>(null)
export const WarehouseOrderProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<IProduct, any>(data || [])
    const contextCreate = useCreateOrderWarehouseContext();

    const addProductItem = (item: IProduct[]) => {
        item?.map(it => {
            let newItem = new ProductModel()
            Object.assign(newItem, it);
            if (!contextCreate.data!.products.find(x => x.id === it.id)) {
                let unit = new CountingUnitModel();
                unit.counting_unit = it.counting_units ? it.counting_units[0] : undefined;
                newItem.unit = [unit]
                contextCreate.data!.products = [...contextCreate.data?.products || [], newItem];
            }
        })
    }
    const removeProductItem = (item: ProductModel) => {
        contextCreate.data!.products = contextCreate.data.products?.filter(x => x.id != item.id);
    }


    return <WarehouseOrderProductsContext.Provider
        value={{
            ...context,
            addProductItem,
            removeProductItem,
        }}>
        {children}
    </WarehouseOrderProductsContext.Provider>
})