import { ShippingProcessContext, ShippingProcessContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectShippingPartnerVarient1 } from "src/based/containers/select-shipping-partner-variant-1";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

export const FilterSelectShippingPartner = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    const { filter, onRefresh, isShowFilter } = useContext(ShippingProcessContext) as ShippingProcessContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.shipping_partner = filter?.shipping_partner?.filter(x => x !== item);
        filter.ship_vendor_code = filter?.shipping_partner?.map((x) => x.business_code).join(',');
        if (filter?.ship_vendor_code?.length === 0) {
            setAll(true);
        }
        !isShowFilter && onRefresh();
    }

    const onSelectShippingPartner = (item) => {
        let check = filter?.shipping_partner?.find((x) => x.id === item.id);
        if (!check) filter.shipping_partner = [...filter!.shipping_partner!, item];
        filter.ship_vendor_code = filter?.shipping_partner?.map((x) => x.business_code).join(',');
        !isShowFilter && onRefresh();
    }

    return <div className="flex flex-row space-x-[10px] w-full items-center">
        {showAll && filter?.shipping_partner?.length == 0 &&
            <div className="flex flex-row">
                <button className="px-2 w-[100px] h-[30px] py-1 relative rounded-full bg-blue-50"
                    onClick={() => { setAll(false) }}
                >
                    <span className="text-lmd text-blue-600 w-full">{t('any')}</span>
                    <div className="border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1">
                        <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                    </div>
                </button>
            </div>
        }

        <div className="gap-2 flex flex-row w-full items-center">
            {filter?.shipping_partner?.length! > 0 &&
                filter?.shipping_partner?.map((item, index) =>

                    <div className="flex flex-row" key={index}>
                        <div className="px-2 w-[100px] h-[30px] py-1 flex justify-center relative rounded-full bg-blue-50">
                            {item.image_ids && item.image_ids?.length > 0 ?
                                item.image_ids && <ImageView className="max-w-full max-h-full" id={item.image_ids[0]} />
                                :
                                <div className="max-w-full max-h-full flex justify-center items-center flex-none">
                                    <img src={"/images/logo.png"} />
                                </div>
                            }
                            <div
                                onClick={() => onRemoveItem(item)}
                                className="border border-blue-600 w-4 flex cursor-pointer items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1">
                                <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                            </div>
                        </div>
                    </div>
                )
            }
            {!showAll &&
                <SelectShippingPartnerVarient1
                    excludeIds={filter?.shipping_partner?.map(x => x.id!) || []}
                    isFirstSearch={filter?.shipping_partner?.length === 0}
                    onSelect={(item) => {
                        onSelectShippingPartner(item)
                    }}
                    onBlur={() => {
                        if (filter?.shipping_partner?.length === 0) {
                            setAll(true)
                        }
                    }}
                />
            }
        </div>
    </div >
})