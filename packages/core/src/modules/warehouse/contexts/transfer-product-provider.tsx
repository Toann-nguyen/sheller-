import { observer } from "mobx-react";
import React from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { PackageModelExtend } from "../../../based/servers";
import { ExpectedQuantity, ITranderProduct } from "../../../based/servers/params/transfer.param";
import { PackageModel } from "../../../models";
import { useCreateTrasferContext } from "./create-transfer-context";

export class TransferProductContextType extends IBaseContextLocalType<ITranderProduct | PackageModelExtend> {
  addProductItem!: (item: ITranderProduct[]) => void;
  addPackageItem!: (items: PackageModelExtend[]) => void;
  deleteItem!: (item, type: "product" | "package") => void;
}

interface IProviderProps {
  children: React.ReactChild
  data?: ITranderProduct[] | PackageModelExtend[]
}

export const TransferProductContext = React.createContext<TransferProductContextType | null>(null)
const TransferProductProvider = observer(({ children, data }: IProviderProps) => {
  const context = useBaseContextLocalProvider<ITranderProduct | PackageModelExtend, any>(data || [])
  const contextCreate = useCreateTrasferContext();
  const addProductItem = (items: ITranderProduct[]) => {
      items.forEach((product) => {
        const existingProduct = contextCreate.data.items.find((p) => p.id === product.id);
        if (existingProduct) {
          //  existingProduct.request_qty += product.request_qty || 1;
        } else {
          const newProduct = new ITranderProduct()
          Object.assign(newProduct, product);
          if (!product.expected_qty) {
            let expectedQuantity: ExpectedQuantity = new ExpectedQuantity();
            expectedQuantity.qty = product.quantity || 1;
            if (product.counting_units) {
              let counting_unit = product.counting_units[product.counting_units.length - 1]
              expectedQuantity.counting_unit_id = counting_unit?.id;
              expectedQuantity.counting_unit_name = counting_unit?.name;
            }
            newProduct.expected_qty = [expectedQuantity];
          } else {
            newProduct.expected_qty = product.expected_qty;
          }

          contextCreate.data.items = [
            ...contextCreate.data.items || [],
            newProduct
          ];
          console.log( "data irtems:  ",contextCreate.data.items);
          
        }
      });
    };

  const addPackageItem = (items: PackageModel[]) => {
    let newArray: PackageModelExtend[] = [];
    items.forEach(el => {
      let pack = new PackageModelExtend()
      pack.package_id = el.id
      pack.code = el.code
      pack.order_id = el.order_id
      pack.order_info = el.order_info
      pack.package_info = el
      if (contextCreate.data.packages?.find(e => e?.package_id == el?.id)) {
      } else {
        newArray.push(pack)
      }
    })
    contextCreate.data.packages = [...contextCreate.data.packages || [], ...newArray]
  }


  const deleteItem = (item, type: "product" | "package") => {
    if (type === "product")
      contextCreate.data.items = contextCreate.data.items?.filter(x => x.id != item.id);
    if (type === "package")
      contextCreate.data.packages = contextCreate.data.packages?.filter(x => x.package_id != item.package_id);
  }

  return <TransferProductContext.Provider
    value={{
      ...context,
      addProductItem,
      deleteItem,
      addPackageItem,
    }}>
    {children}
  </TransferProductContext.Provider>
})
export { TransferProductProvider };

