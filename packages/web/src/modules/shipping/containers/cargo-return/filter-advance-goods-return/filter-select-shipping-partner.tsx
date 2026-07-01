import { CargoReturnContext, CargoReturnContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectShippingPartnerVarient1 } from "src/based/containers/select-shipping-partner-variant-1";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

export const FilterSelectShippingPartner = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    const { filter, onRefresh, } = useContext(CargoReturnContext) as CargoReturnContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.shipping_partner = filter?.shipping_partner?.filter(x => x !== item);
        filter.return_by_shipping_vendor_id = filter?.shipping_partner?.map(x => x.id).join(',');
        onRefresh();
    }

    const onSelectShippingPartner = (item) => {
        let check = filter?.shipping_partner?.find(x => x.id === item.id);
        if (!check)
            filter.shipping_partner = [...filter.shipping_partner || [], item];
        filter.return_by_shipping_vendor_id = filter?.shipping_partner?.map(x => x.id).join(',');
        onRefresh();
    }

    return <div className="flex flex-row space-x-[10px] w-full items-center">
        {showAll && filter?.shipping_partner?.length == 0 &&
            <div className="flex flex-col items-start">
                <button className="py-1 px-2 min-w-[90px] justify-center items-center flex flex-row space-x-1 rounded-full bg-blue-50"
                    onClick={() => { setAll(false) }}
                >
                    <span className="text-lmd text-blue-600 font-medium">{t('any')}</span>
                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
        }

        <div className="gap-2 flex flex-row w-full items-center flex-wrap">
            {filter?.shipping_partner?.length! > 0 &&
                filter?.shipping_partner?.map((item, index) =>
                    <div className="flex flex-row" key={index}>
                        <div className="px-2 w-[100px] h-[24px] py-1 flex justify-center rounded-full bg-blue-50">
                            {item.image_ids && item.image_ids?.length > 0 ?
                                item.image_ids && <ImageView className="w-full h-full" id={item.image_ids[0]} />
                                :
                                <div className="w-full h-full flex justify-center items-center flex-none">
                                    <img src={"/images/logo.png"} />
                                </div>
                            }
                            <div className="flex flex-col flex-none cursor-pointer" onClick={() => { onRemoveItem(item) }}> <IconBase icon="close-outline" size={"16px"} color={Colors.gray[500]} /></div>
                        </div>
                    </div>
                )
            }
            {!showAll &&
                <div className="w-1/6">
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
                </div>
            }
        </div>
    </div >
})