import { ListIndustryVendorContext, ListIndustryVendorContextType, ListIndustryVendorFilterType, ListIndustryVendorProvider } from "core-modules";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { HeaderListIndustryVendor } from "src/modules/warehouse/components/detail-vendor/product-in-vendor/create-product-vendor/header-list-industry-vendor";
import { ItemIndustryVendor } from "./item-industry-vendor-detail";



const EmptyListIndustryVendor = () => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });

    return (
        <>
        {/* <div className="flex flex-col justify-center items-center gap-3 h-[350px]">
            <IconBase icon="product-outline" color="#CBCBCB" className="w-[60px] h-[60px]" />
            <span className="text-lmd text-gray-500">{t('there_are_no_product_yet')}</span>
        </div> */}
            {
                [1, 2, 3, 4].map((item, index) => {
                    return (<ItemIndustryVendor item={Item} index={index} />)
                })
            }
        </>
    )
}

const Item = [
    {
        id: 1,
        name: 'item 1'
    }
]

export const ListIndustryInVendorDetail = ({ type }) => {
    const [t, i18n, ready] = useTranslation("vendor", { keyPrefix: "detail" });
    return (
        <div className="h-[400px]">
            <ListIndustryVendorProvider object_id={1} object_type={2}>
                <BaseList2<ListIndustryVendorFilterType, ListIndustryVendorContextType>
                    renderItem={(item, index) => <ItemIndustryVendor item={item} index={index} />}
                    context={ListIndustryVendorContext}
                    label={t('product')?.toLocaleLowerCase() || ''}
                    advanceHeader={<HeaderListIndustryVendor context={ListIndustryVendorContext} />}
                    renderEmpty={<EmptyListIndustryVendor />}
                />
            </ListIndustryVendorProvider>

        </div>
    )

}

