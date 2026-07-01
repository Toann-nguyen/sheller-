import { ProductInQuotationSheetContext, ProductInQuotationSheetProvider, useCreateProductPriceQuotesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ProductInQuotingBill } from "src/modules/sale/components/product-price-quote/product-in-offer";
import { AddProductContainer } from "../product-table-content/add-product-container";
import { HeaderTableProduct } from "../product-table-content/header-table-product";
import { ToolbarProduct } from "../product-table-content/toolbar-product";


export const ListProducts = observer(() => {
    const { data } = useCreateProductPriceQuotesContext();
    let dataView = data.product_list
    const [t,] = useTranslation("product_price_quote", { keyPrefix: "create" });

    return (
        <div className=" w-full">
            <ProductInQuotationSheetProvider data={dataView}>
                <BaseListLocal
                    headerTable={<HeaderTableProduct />}
                    context={ProductInQuotationSheetContext}
                    renderItem={(item, index) => {
                        return <ProductInQuotingBill item={item} key={index} />
                    }}
                    createItem={<AddProductContainer />}
                    renderToolbar={
                        <ToolbarProduct />
                    }
                    label={t('product') || ''}
                />
            </ProductInQuotationSheetProvider>
        </div >
    )
})