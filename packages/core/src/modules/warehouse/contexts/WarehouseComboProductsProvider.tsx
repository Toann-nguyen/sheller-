import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { IProduct } from "../../../based/servers";
import { CountingUnitQuantityModel } from "../../../models/counting-unit-model";
import { IngredientProductModel } from "../../../models/ingredient-product-model";
import { useCreateComboProductContext } from "../../product";

export class WarehouseComboProductsContextType extends IBaseContextLocalType<IngredientProductModel> {
    addProductItem!: (value: IProduct[]) => void;
    deleteItem!: (value: IngredientProductModel) => void;
}

interface IProviderProps {
    children: React.ReactNode
    data?: IngredientProductModel[];
}

export const WarehouseComboProductsContext = React.createContext<WarehouseComboProductsContextType | null>(null)
const WarehouseComboProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<any, any>(data || [])
    const contextCreate = useCreateComboProductContext();
    const addProductItem = (items: IProduct[]) => {
        items.forEach((item) => {
            let result = contextCreate.data.ingredient_products.find((x => x.product_id == item.id))
            if (result) {
                // result.quantity = result.quantity! + 1;
            } else {
                let quantity: CountingUnitQuantityModel = new CountingUnitQuantityModel();
                quantity.qty = 1;
                if (item.counting_units && item.counting_units.length > 0) {
                    quantity.counting_unit_id = item.counting_units[0].id;
                    quantity.counting_unit_name = item.counting_units[0].name;
                }
                let temp: IngredientProductModel = {
                    product_id: item.id,
                    product_name: item.name,
                    product_sku: item.sku,
                    product_barcode: item.barcode,
                    product_image_ids: item.image_ids,
                    quantity: [quantity],
                    counting_units: item.counting_units || [],
                }
                contextCreate.data.ingredient_products = [...contextCreate.data.ingredient_products, temp]
            }
        })
    }

    const deleteItem = (item: IngredientProductModel) => {
        contextCreate.data.ingredient_products = contextCreate.data.ingredient_products.filter(x => x.product_id != item.product_id)
    }

    return <WarehouseComboProductsContext.Provider
        value={{
            ...context,
            addProductItem,
            deleteItem,
        }}>
        {children}
    </WarehouseComboProductsContext.Provider>
})
export { WarehouseComboProductsProvider };

