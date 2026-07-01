import classNames from "classnames";
import { useCretateOrderProductContext } from "core-modules";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";

export const ShippingPartner = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();
    return <div className="flex flex-col">
        <div className={classNames("flex flex-row h-11 items-center justify-between px-3 border-b",
            { "opacity-30": data?.require_shipping_policy }
        )}>
            <div className="flex flex-row space-x-2 items-center">
                <span className="font-medium text-lmd">{t("shipping_partner")}</span>
            </div>
            <CheckBox
                size="xs"
                disabled={data?.require_shipping_policy}
                label={t("specific_shipping_request")!}
                onChange={() => {
                    data!.require_shipping = !data?.require_shipping;
                }}
                checked={data?.require_shipping}
            />
        </div>
        <div className="flex flex-row gap-3 p-3">
            {data?.require_shipping && cacheService?.listShipVendors?.map((el, index) => (
                <div
                    key={index}
                    onClick={() => {
                        data!.ship_vendor_id = el.id
                        data.shippign_vendor = el
                    }}
                    className={classNames("cursor-pointer hover:shadow-md py-1 h-[65px] w-[118px] px-3 flex flex-col justify-center ", {
                        "bg-blue-50 border border-blue-600": data!.ship_vendor_id === el.id
                    },
                        { "bg-gray-50 border": data!.ship_vendor_id !== el.id }
                    )}
                >
                    {el?.image_ids && el?.image_ids.length > 0 ?
                        <ImageView id={el?.image_ids[0]} className="w-full h-[35px] object-contain" />
                        :
                        <img src={'/images/app/logo.png'} className="w-full h-[35px] object-contain" />
                    }
                </div>
            ))}
        </div>
    </div>
});