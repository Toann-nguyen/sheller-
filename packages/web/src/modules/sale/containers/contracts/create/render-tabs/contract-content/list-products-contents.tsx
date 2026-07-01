import { ContractsProductsContext, ContractsProductsProvider, useCreateContractssContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ProductInContract } from "src/modules/sale/components/contracts/product-in-contract";
import { AddProductContainer } from "./add-product-container";
import { HeaderTableProduct } from "./header-table-product";
import { ToolbarProduct } from "./toolbar-product";
interface IProps {
}

export const ListProductsContentsContracts = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('contracts');
    const { data } = useCreateContractssContext();
    let dataView = data.product_list

    return (
        <ContractsProductsProvider data={dataView}>
            <BaseListLocal
                headerTable={<HeaderTableProduct />}
                context={ContractsProductsContext}
                renderItem={(item, index) => {
                    return <ProductInContract item={item} key={index} />
                }}
                createItem={<AddProductContainer context={ContractsProductsContext} />}
                renderToolbar={
                    <ToolbarProduct
                        context={ContractsProductsContext}
                    />
                }

                label={t('product') || ''}
            />
        </ContractsProductsProvider>

    );
})