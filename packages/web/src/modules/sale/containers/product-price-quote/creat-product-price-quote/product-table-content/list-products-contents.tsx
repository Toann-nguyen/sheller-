import { ContractsProductsContext, ContractsProductsProvider, useCreateContractssContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ProductInQuotingBill } from "src/modules/sale/components/product-price-quote/product-in-offer";
import { AddProductContainer } from "./add-product-container";
import { HeaderTableProduct } from "./header-table-product";
import { ToolbarProduct } from "./toolbar-product";
interface IProps {
}

export const ListProductsContentsContracts = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('product_price_quote', { keyPrefix: 'create' });
    const { data } = useCreateContractssContext();
    let dataView = data.product_list

    return (
        <ContractsProductsProvider data={dataView}>
            <BaseListLocal
                headerTable={<HeaderTableProduct />}
                context={ContractsProductsContext}
                renderItem={(item, index) => {
                    return <ProductInQuotingBill item={item} key={index} />
                }}
                createItem={<AddProductContainer context={ContractsProductsContext} />}
                renderToolbar={
                    <ToolbarProduct />
                }
                label={t('product') || ''}
            />
        </ContractsProductsProvider>
    );
})