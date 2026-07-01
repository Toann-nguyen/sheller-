import { useCreateInventorysContext } from "core-modules";
import { InventoryProductModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";
import { InventoryResult } from "../common-items/inventory-result";

interface Iprops {
    index?: any,
    item: InventoryProductModel
}

export const ProductOfTransitionBillStep2 = observer(({ index, item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    return (
        <div className="w-full">
            <div className="w-full flex flex-row border-b-[1px] relative">
                <div className="flex pl-3 py-2 flex-[1] items-start flex-col border-r-[1px]">
                    <div className="flex flex-row items-center justify-end w-full px-2">
                        <CheckBox size="md" checked={item?.selected} onChange={() => { item.selected = !item.selected }} />
                    </div>
                    <div className="flex flex-row space-x-2">
                        {item?.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-[72px] h-10" />
                            :
                            <div className="w-[72px] h-10 flex justify-center items-center">
                                <img src={"/images/logo.png"} className="object-cover" />
                            </div>
                        }
                        <div className="flex flex-col flex-1 space-y-1">
                            <span className="text-lmd font-medium text-black line-clamp-1">{item?.name}</span>
                            <span className="text-lxs">SKU: {item?.sku}</span>
                            <span className="text-lxs">{t('barcode')}: {item?.barcode}</span>
                        </div>
                    </div>
                </div>
                <div className=" w-[131px] text-center flex flex-col py-2">
                    <span className="font-medium text-lmd">{t("need_transit")}</span>
                    {item?.expected_quantity?.map((el, index) => (
                        <span key={index} className="text-gray-900">{el.quantity} {el.unit?.name}</span>
                    ))}
                </div>
                <div className="flex-[2]">
                    <InventoryResult item={item} />
                </div>
            </div>
        </div >
    )
})