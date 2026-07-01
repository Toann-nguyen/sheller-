import { ProductListingsAgentContext, ProductListingsAgentProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { FilterProducts } from "./filter-products";
import { ListProducts } from "./list-products";



export const ProductServices = observer(() => {

    const [t] = useTranslation('distribution-account-agency');

    return (
        <>
            <ProductListingsAgentProvider has_price={1}>
                <div className="m-3">
                    <span className="text-gray-900 text-llg font-medium">{t('brokerage_product')}</span>
                    <div className="mt-2 border rounded-sm">
                        <FilterProducts context={ProductListingsAgentContext} />
                        <ListProducts  context={ProductListingsAgentContext} />
                    </div>
                </div>
            </ProductListingsAgentProvider>
        </>
    )
});
