import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { IProduct } from "../../../based/servers";
import { ProductPackingReqExtends, RequestQuantity } from "../../../based/servers/params/packing-requirements-warehouse.param";
import { useCreatePackingRequirementsgWarehousesContext } from "./create-packing-requirements-warehouse-context";

export class WarehousePackingReqProductsContextType extends IBaseContextLocalType<IProduct> {
  addProducts!: (value: (IProduct & ProductPackingReqExtends)[]) => void;
  removeProduct!: (value: IProduct) => void;
}

interface IProviderProps {
  children: React.ReactNode
  data?: IProduct[];
}

export const WarehousePackingReqProductsContext = React.createContext<WarehousePackingReqProductsContextType | null>(null)
const WarehousePackingReqProductsProvider = observer(({ children, data }: IProviderProps) => {
  const context = useBaseContextLocalProvider<IProduct, any>(data || [])
  const contextCreate = useCreatePackingRequirementsgWarehousesContext();
  const addProducts = (items: ProductPackingReqExtends[]) => {
    items.forEach((product) => {
      const existingProduct = contextCreate.data.items.find((p) => p.id === product.id);
      if (existingProduct) {
        // existingProduct.request_qty += product.request_qty || 1;
      } else {
        const newProduct = new ProductPackingReqExtends();
        Object.assign(newProduct, product);
        if (!product.request_qty) {
          let requestQuantity: RequestQuantity = new RequestQuantity();
          requestQuantity.qty = product.quantity || 1;
          if (product.counting_units) {
            let counting_unit = product.counting_units[product.counting_units.length - 1]
            requestQuantity.counting_unit_id = counting_unit?.id;
            requestQuantity.counting_unit_name = counting_unit?.name;
          }
          newProduct.request_qty = [requestQuantity];
        } else {
          newProduct.request_qty = product.request_qty;
        }
        contextCreate.data.items = [
          ...contextCreate.data.items || [],
          newProduct
        ];
      }
    });
  };

  const removeProduct = (item) => {
    contextCreate.data.items = contextCreate.data.items.filter(x => x.id !== item.id);
  }

  return <WarehousePackingReqProductsContext.Provider
    value={{
      ...context,
      addProducts,
      removeProduct,
    }}>
    {children}
  </WarehousePackingReqProductsContext.Provider>
})
export { WarehousePackingReqProductsProvider };

