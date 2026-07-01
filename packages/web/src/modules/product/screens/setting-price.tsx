import { StatusSortProductPrice } from "core-assets";
import { CreateProductSettingPriceProvider, ProductPriceSettingContext, ProductPriceSettingContextType, ProductPriceSettingProvider, useProductPriceSettingContext } from "core-modules";
import { IProduct } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemProductSettingPrice } from "../components/item-product-setting-price";
import { ProductListFilterContainer } from "../containers/product-list-filter";
import { ProductSettingPriceFilterDefaultContainer } from "../containers/product-setting-price-filter-default";
import { ProductSettingPriceHeaderContainer } from "../containers/product-setting-price-header";
import { CreateSettingPriceContainer } from "../containers/setting-price/create-setting-price";

export const SettingPriceScreen = observer(() => {
    return (
        <ProductPriceSettingProvider>
            <PriceSettingLayout />
        </ProductPriceSettingProvider>

    )
})


export const PriceSettingLayout = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'setting_price' });
    const { setCreate, setItemUpdate } = useProductPriceSettingContext()
    const { state } = useLocation()

    useEffect(() => {
        if (state && state?.id) {
            setItemUpdate({ id: state.id })
            setCreate(true)
        }
    }, [state])

    const dataSort = [
        {
            key: StatusSortProductPrice.high_low,
            label: t('high_low') || ''
        },
        {
            key: StatusSortProductPrice.low_high,
            label: t('low_high') || ''
        }
    ];

    return (
        <BaseList2<IProduct, ProductPriceSettingContextType>
            filter={<ProductListFilterContainer />}
            filterDefault={<ProductSettingPriceFilterDefaultContainer />}
            header={<ProductSettingPriceHeaderContainer context={ProductPriceSettingContext} />}
            context={ProductPriceSettingContext}
            create={
                <CreateProductSettingPriceProvider>
                    <CreateSettingPriceContainer context={ProductPriceSettingContext} />
                </CreateProductSettingPriceProvider>
            }
            renderItem={(item, index) => <ItemProductSettingPrice key={index} item={item} context={ProductPriceSettingContext} />}
            label={t('product') || ''}
            dataSort={dataSort}
        // printBarcode={true}
        />
    );
})