import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { ImportProductModel, ProductAPI } from "../../../based/servers";
import { ProductListingsContextType } from "./ProductListingsProvider";

export class ImportProductData {
    @observable dataProduct: ImportProductModel[] = [];
    @observable file?: File = undefined;
    constructor() {
        makeObservable(this);
    }
}

export type ImportProductContextType = {
    data: ImportProductData;
    onImportProduct: () => Promise<any>;
}
export const ImportProductContext = React.createContext<ImportProductContextType>({
    data: new ImportProductData(),
    onImportProduct: () => Promise.resolve({})
});
export function useImportProductContext(): ImportProductContextType {
    return useContext(ImportProductContext)
}

interface IProps {
    children: React.ReactNode;
    context: any
}

export const ImportProductProvider = observer(({ children, context }: IProps) => {

    const zoomUsValue = useProviderImportProductContext(context)
    return <ImportProductContext.Provider value={zoomUsValue}>{children}</ImportProductContext.Provider>
})

function useProviderImportProductContext(context): ImportProductContextType {
    const [data, setData] = useState<ImportProductData>(new ImportProductData())
    const { isCreate } = useContext(context) as ProductListingsContextType;
    const initData = () => {
        // data.is_service = 0;
    }

    const getDetailProduct = async (id) => {
        let res = await ProductAPI.detailProduct(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }



    const onImportProduct = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: ''
        }
        let dataProduct = data.dataProduct.map((item) => {
            let obj = {
                ...item,
                is_service: item.typeImport === "SP thường" ? 0 : 1
            }
            return obj;
        })
        let resImport = await ProductAPI.importProduct(dataProduct);
        if (resImport.Status) {
            res.message = resImport.Message;
            res.status = true;
        }
        res.message = resImport.Message;
        return res;
    }


    return {
        onImportProduct,
        data,
    }
}