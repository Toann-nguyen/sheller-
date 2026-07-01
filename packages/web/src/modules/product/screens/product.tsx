import { StatusSortProductList } from "core-assets";
import { CreateProductProvider, ImportProductProvider, ProductListingsContext, ProductListingsContextType, ProductListingsProvider, useProductListingsContext } from "core-modules";
import { IProduct } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { BaseListGridList } from "src/based/containers/base-list-grid-list";
import { ItemProduct } from "../components/item-product";
import { ItemProductGrid } from "../components/item-product-grid";
import { CreateProductContainer } from "../containers/create-product/create-product";
import { ImportProductContainer } from "../containers/import-product/import-product";
import { ProductListFilterContainer } from "../containers/product-list-filter";
import { ProductListFilterDefaultContainer } from "../containers/product-list-filter-default";
import { ProductListFilterGrid } from "../containers/product-list-filter-grid";
import { ProductListHeaderContainer } from "../containers/product-list-header";

export const ProductScreen = observer(() => {
    return (
        <ProductListingsProvider >
            <ProductLayout />
        </ProductListingsProvider>
    )
})

const ProductLayout = observer(() => {
    const [t, i18n, ready] = useTranslation('product');
    const { setItemUpdate, setCreate } = useProductListingsContext()
    const { state } = useLocation()

    useEffect(() => {
        if (state && state?.id) {
            setItemUpdate({ id: state.id })
            setCreate(true)
        }
    }, [state])

    const dataSort = [
        {
            key: '-' + StatusSortProductList.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortProductList.created_at,
            label: t('created_at_old') || ''
        }
    ];

    return (
        <BaseListGridList<IProduct, ProductListingsContextType>
            filterGrid={<ProductListFilterGrid />}
            filter={<ProductListFilterContainer />}
            filterDefault={<ProductListFilterDefaultContainer />}
            header={<ProductListHeaderContainer context={ProductListingsContext} />}
            create={
                <CreateProductProvider context={ProductListingsContext}>
                    <CreateProductContainer context={ProductListingsContext} />
                </CreateProductProvider>
            }
            import={
                <ImportProductProvider context={ProductListingsContext}>
                    <ImportProductContainer context={ProductListingsContext} />
                </ImportProductProvider>
            }
            context={ProductListingsContext}
            renderItemList={(item, index) => <ItemProduct key={index} item={item} context={ProductListingsContext} />}
            renderItemGrid={(item, index) => <ItemProductGrid key={index} item={item} context={ProductListingsContext} />}
            label={t('label_product') || ''}
            dataSort={dataSort}
            printBarcode={true}
        />
    );
})