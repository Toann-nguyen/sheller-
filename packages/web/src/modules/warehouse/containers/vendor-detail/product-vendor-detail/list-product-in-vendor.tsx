import { StatusAdvance } from "core-assets";
import { ListProductVendorContext, ListProductVendorContextType, ListProductVendorFilterType, ListProductVendorProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { BaseList2 } from "src/based/containers/base-list-2";
import { HeaderListProductVendor } from "src/modules/warehouse/components/detail-vendor/product-in-vendor/header-list-product-vendor";
import { IconBase } from "web-components";
import { ItemProductInVendor } from "../../../components/detail-vendor/product-in-vendor/item-product-in-vendor";


const EmptyListProductVendor = () => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });

    return (
        <div className="flex flex-col justify-center items-center gap-3 h-[350px]">
            <IconBase icon="product-outline" color="#CBCBCB" className="w-[60px] h-[60px]" />
            <span className="text-lmd text-gray-500">{t('there_are_no_product_yet')}</span>
        </div>
    )
}



export const ListProductInVendor = observer(() => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { id } = useParams<{ id: string }>()
    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('ascName') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('descName') || ''
        }
    ];


    return (
        <>
            <ListProductVendorProvider vendor_id={Number(id)}>
                <BaseList2<ListProductVendorFilterType, ListProductVendorContextType>
                    renderItem={(item, index) => <ItemProductInVendor key={index} item={item} />}
                    context={ListProductVendorContext}
                    label={t('product')?.toLocaleLowerCase() || ''}
                    advanceHeader={<HeaderListProductVendor context={ListProductVendorContext} dataSort={dataSort} />}
                    dataSort={dataSort}
                    // renderTitle={<TitleListContractCompanyDetail />}
                    renderEmpty={<EmptyListProductVendor />}
                />
            </ListProductVendorProvider>
        </>
    )
})