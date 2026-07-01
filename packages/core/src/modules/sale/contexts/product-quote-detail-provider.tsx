import { observer } from "mobx-react";
import React, { useEffect } from "react";
import { ITax, ProductQuoteAPI } from "../../../based/servers";
import { ProductInQuoteBillDetail, ProductPriceQuoteModel } from "../../../models";


export const ProductQuoteDetailsContext = React.createContext<ProductPriceQuoteModel>(new ProductPriceQuoteModel());

export const useProductQuoteDetailsContext = () => React.useContext(ProductQuoteDetailsContext)
interface IProviderProps {
    children: React.ReactNode
    productQuoteId: number | string
}

const ProductQuoteDetailsProvider = observer(({ children, productQuoteId }: IProviderProps) => {
    const [dataDetail, setDataDetail] = React.useState<ProductPriceQuoteModel>(new ProductPriceQuoteModel());

    const getDetailProductQuote = async () => {
        let resApi = await ProductQuoteAPI.detailProductQuote(productQuoteId)
        if (resApi.Status) {
            let dataMap = Object.assign(new ProductPriceQuoteModel(), resApi.Data.data)
            dataMap.products = resApi.Data.data.products.map(el => {
                let newProduct = Object.assign(new ProductInQuoteBillDetail(), el)
                newProduct.taxes = el.taxes.map(tax => {
                    let newTax = Object.assign(new ITax(), tax)
                    return newTax
                })
                return newProduct
            })
            setDataDetail(dataMap)
        }
    }

    useEffect(() => {
        getDetailProductQuote()
    }, [])

    return <ProductQuoteDetailsContext.Provider value={dataDetail}>
        {children}
    </ProductQuoteDetailsContext.Provider>
})
export { ProductQuoteDetailsProvider };


