import { observer } from "mobx-react";
import React, { useReducer, useState } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { ComBoPackingSelected, IOrder, IProduct, NewProductExtends, NewProductPacking, PackingOrderExtends, PackingPackageModel, ProductComBoExtends, Quantity, SaleOrderItemExtend } from "../../../based/servers";
import { useCreatePackingWarehousesContext } from "./create-packing-warehouse-context";

export class WarehousePackingProductsContextType extends IBaseContextLocalType<PackingOrderExtends | PackingPackageModel> {
    dataCreate?: IOrder;
    addProductItem!: (value: (IProduct & ProductComBoExtends)[]) => void;
    addNewProductItem!: (value: (NewProductExtends)[]) => void;
}

interface IProviderProps {
    children: React.ReactNode
    data?: PackingOrderExtends[] | PackingPackageModel[] | ComBoPackingSelected[] | NewProductPacking[] | SaleOrderItemExtend[];
}

export const WarehousePackingProductsContext = React.createContext<WarehousePackingProductsContextType | null>(null)
const WarehousePackingProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<any, any>(data || [])
    const [dataCreate, setdataCreate] = useState<IOrder>();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const contextCreate = useCreatePackingWarehousesContext();
    const addProductItem = (items: ProductComBoExtends[]) => {
        let indexOther = contextCreate.data.dataComboProduct?.findIndex(x => x.type_temp === "other")
        if (indexOther != undefined && indexOther >= 0) {
            contextCreate.data.dataComboProduct = contextCreate.data.dataComboProduct?.map((obj, index) => {
                if (index == indexOther) {
                    for (let j = 0; j < items.length; j++) {
                        const element = items[j];
                        let resultProduct = obj.products.find(x => x.id == element.id);
                        if (!resultProduct) {
                            if (!element.qty_product || element.quantity === 0) {
                                let quantity: Quantity = new Quantity();
                                quantity.qty = element.quantity || 1;
                                if (element.counting_units) {
                                    let counting_unit = element.counting_units[element.counting_units.length - 1]
                                    quantity.counting_unit_id = counting_unit?.id;
                                    quantity.counting_unit_name = counting_unit?.name;
                                }
                                element.qty_product = [quantity];
                            }
                            obj.products = [...obj.products, element];

                        }
                    }
                }

                return obj;
            })
        } else {
            let model = new ComBoPackingSelected();
            model.type_temp = "other";
            model.products = items.map((product) => {
                const newProduct = new ProductComBoExtends();
                Object.assign(newProduct, product);
                if (!product.qty_product) {
                    let quantity: Quantity = new Quantity();
                    quantity.qty = product.quantity || 1;
                    if (product.counting_units) {
                        let counting_unit = product.counting_units[product.counting_units.length - 1]
                        quantity.counting_unit_id = counting_unit?.id;
                        quantity.counting_unit_name = counting_unit?.name;
                    }
                    newProduct.qty_product = [quantity];
                } else {
                    newProduct.qty_product = product.qty_product;
                }
                return newProduct;

            })

            contextCreate.data.dataComboProduct = [...contextCreate.data.dataComboProduct || [], model];

        }
    }
    const addNewProductItem = (items: NewProductExtends[]) => {
        let indexOther = contextCreate.data.dataNewProduct?.findIndex(x => x.type_temp === "other")
        if (indexOther != undefined && indexOther >= 0) {

            contextCreate.data.dataNewProduct = contextCreate.data.dataNewProduct?.map((obj, index) => {
                if (index == indexOther) {
                    for (let j = 0; j < items.length; j++) {
                        const element = items[j];
                        let resultProduct = obj.products.find(x => x.id == element.id);
                        if (!resultProduct) {
                            if (!element.qty_product || element.quantity === 0) {
                                let quantity: Quantity = new Quantity();
                                quantity.qty = element.quantity || 1;
                                if (element.counting_units) {
                                    let counting_unit = element.counting_units[element.counting_units.length - 1]
                                    quantity.counting_unit_id = counting_unit?.id;
                                    quantity.counting_unit_name = counting_unit?.name;
                                }
                                element.qty_product = [quantity];
                            }
                            obj.products = [...obj.products, element];
                        }
                    }
                }
                return obj;
            })
        } else {
            let model = new NewProductPacking();
            model.type_temp = "other";
            model.products = items.map((product) => {
                const newProduct = new NewProductExtends();
                Object.assign(newProduct, product);
                if (!product.qty_product) {
                    let quantity: Quantity = new Quantity();
                    quantity.qty = product.quantity || 1;
                    if (product.counting_units) {
                        let counting_unit = product.counting_units[product.counting_units.length - 1]
                        quantity.counting_unit_id = counting_unit?.id;
                        quantity.counting_unit_name = counting_unit?.name;
                    }
                    newProduct.qty_product = [quantity];
                } else {
                    newProduct.qty_product = product.qty_product;
                }
                return newProduct;

            })

            contextCreate.data.dataNewProduct = [...contextCreate.data.dataNewProduct || [], model];
        }
    }
    
    return <WarehousePackingProductsContext.Provider
        value={{
            ...context,
            dataCreate,
            addProductItem,
            addNewProductItem,
        }}>
        {children}
    </WarehousePackingProductsContext.Provider>
})
export { WarehousePackingProductsProvider };

