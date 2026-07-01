import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { IProduct, ItemPrintProducts, ObjectNameSettingPrice, PrintBarcodeProducts } from "../../../based/servers";

export class PrintBarcodeProductsContextType extends IBaseContextLocalType<ItemPrintProducts> {
    dataPrint!: PrintBarcodeProducts;
    addProductItem!: (value: IProduct[]) => void;
    clearData!: () => void;
    onValidate!: () => boolean;
}

interface IProviderProps {
    children: React.ReactChild
}

export const PrintBarcodeProductsContext = React.createContext<PrintBarcodeProductsContextType | null>(null)

export function usePrintBarCodeProduct(): PrintBarcodeProductsContextType {
    return useContext(PrintBarcodeProductsContext) as PrintBarcodeProductsContextType
}
const PrintBarcodeProductsProvider = observer(({ children }: IProviderProps) => {
    const [dataPrint, setDataPrint] = useState<PrintBarcodeProducts>(new PrintBarcodeProducts())
    const context = useBaseContextLocalProvider<ItemPrintProducts, any>(dataPrint?.products || [])

    const initData = () => {
        dataPrint.price_apply = new ObjectNameSettingPrice();
        dataPrint.price_apply.id = 0;
        dataPrint.price_apply.name = "Mặc định";
    }

    useEffect(() => {
        initData()
    }, [])

    const addProductItem = (item: IProduct[]) => {
        item?.map(it => {
            let itemPrice = it?.price_settings?.find(x => x.customer_group_id === dataPrint.price_apply?.id);
            let newItem = new ItemPrintProducts()
            newItem.id = it.id;
            newItem.product = it;
            newItem.price = itemPrice?.price;
            dataPrint!.products = [...dataPrint?.products || [], newItem];
        })
    }

    const onValidate = () => {
        let check = true;

        if (dataPrint.products?.length === 0) {
            check = false;
            dataPrint.err_product = "error_product";
        } else {
            dataPrint.err_product = undefined;
        }

        dataPrint.products?.map(x => {
            if (!x.tem_qty) {
                check = false;
                x.err_qty = "error_qty";
            } else {
                x.err_qty = undefined;
            }

            if (!x.price) {
                check = false;
                x.err_price = "error_price";
            } else {
                x.err_price = undefined;
            }
        })
        return check;
    }

    const clearData = () => {
        setDataPrint(new PrintBarcodeProducts());
    }

    return <PrintBarcodeProductsContext.Provider
        value={{
            ...context,
            data: dataPrint?.products || [],
            dataPrint,
            addProductItem,
            clearData,
            onValidate
        }}>
        {children}
    </PrintBarcodeProductsContext.Provider>
})
export { PrintBarcodeProductsProvider };

