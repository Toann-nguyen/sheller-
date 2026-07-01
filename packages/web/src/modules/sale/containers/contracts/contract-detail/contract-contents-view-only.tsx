import { ProductContractSimpleDetail } from "core-model";
import { ProductViewSimpleDetailContext, ProductViewSimpleDetailProvider, useContractDetailsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemViewProductOnly } from "src/modules/sale/components/contract-details/item-view-product-only";
import { HeaderTableProduct } from "../create/render-tabs/contract-content/header-table-product";
import { ProductTotal } from "./product-total";

export const ContractContentViewOnly = observer(() => {
    const [t,] = useTranslation("contracts");
    const data = useContractDetailsContext();
    let dataView = data.products
    return (
        <div className=" w-full" >
            {data.products && data.products.length > 0 &&
                <div className="w-full">
                    <div className="w-full p-3">
                        <span className="text-gray-900 font-medium text-lg">{t('product_need_buy')}</span>
                    </div>
                    <ProductViewSimpleDetailProvider<ProductContractSimpleDetail> data={dataView}>
                        <BaseListLocal<ProductContractSimpleDetail, any>
                            context={ProductViewSimpleDetailContext}
                            headerTable={<HeaderTableProduct />}
                            renderItem={(item, index) => <ItemViewProductOnly item={item} key={index} />}
                            label={t('product') || ''}
                            createItem={
                                <ProductTotal />
                            }
                        />
                    </ProductViewSimpleDetailProvider>
                </div>
            }
        </div >

    )
})