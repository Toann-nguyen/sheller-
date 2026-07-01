import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

export const AddNewProductVendorContentStep2 = () => {
    const [t, i18n, ready] = useTranslation("vendor", { keyPrefix: "detail" });

    return (
        <div className="h-[400px] w-full justify-between">
            {/* <ListIndustryVendorProvider object_id={1} object_type={2}>
                <BaseList2<ListIndustryVendorFilterType, ListIndustryVendorContextType>
                    renderItem={(item, index) => <ItemIndustryVendor item={item} index={index} />}
                    context={ListIndustryVendorContext}
                    label={t('product')?.toLocaleLowerCase() || ''}
                    advanceHeader={<div></div>}
                />
            </ListIndustryVendorProvider> */}
            {
                [1, 2].map((item, index) => {
                    return (<Item item={Item} index={index} />)
                })
            }
        </div>
    )
}

const Item = ({ item, index }) => {
    const [t, i18n, ready] = useTranslation("vendor", { keyPrefix: "detail" });

    return (
        <div key={index} className="h-[99px] w-full items-start flex gap-3 p-2 pr-4 border-b border-gray-100 ">
            <ImageView id={3} src={'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTxmj4aqpH-SNlTP_RSvTHdM3QsNkVJguMXdmYjw85AENw33_ziSauBzDXDOFnfsMvErfR2pC8B69jOXOtFEPGopv4Ya-iYU0fHpMLbOn2CEtn8p6EG39GXZazJLbO7IAlH5IIuerIwCZA&usqp=CAc'} className="w-[72px] h-[40px] object-cover" />
            <div className="flex flex-col flex-none w-[350px]">
                <span className="text-lxs text-gray-400 pb-1">{t('name_of_sale_goods')}:</span>
                <span className="text-lmd text-gray-900 font-medium pb-1">HP Pavillion 15-eh2560nd Laptop - HP Store Nederland</span>
                <span className="text-lxs text-gray-700">{t('manufacture')}: LG Electronics</span>
                <span className="text-lxs text-gray-700">{t('origin')}: Hàn Quốc</span>
            </div>
            <div className="flex flex-col justify-start items-start gap-1 flex-none w-[405px]">
                <span className="text-lxs text-gray-400">{t('name_of_imported_goods')}:</span>
                <div className="flex flex-col gap-[2px]">
                    <div className="flex items-center ">
                        <span className="text-md text-gray-700">Công ty TNHH Phân phối DGWORLD</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center w-full h-[99px]">
                <IconBase icon='delete-outline' className="cursor-pointer" size='14' color={Colors.gray[400]} />
            </div>
        </div>
    )
}