import { useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectCreatorShippingPartnerWarehouseContainer } from "web-container";
interface Iprop {
}

export const DetailOptionOfShipping = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext()
    return (
        <div className="w-full " >
            <span className="font-medium text-md mb-[6px]">{t("shipping_partner")}</span>
            <SelectCreatorShippingPartnerWarehouseContainer
                label={t('choose_shipping_partner') || ''}
                placeholder={t('enter_shipping_partner_name') || ''}
                value={detail.ship_by_vendor_info}
                disabled
            />
            {detail!.ship_by_vendor_id &&
                <div className="flex flex-row space-x-2 mt-2 w-[250px]">
                    <span className="text-black flex-none font-medium">{t("transport_fee")}: </span>
                    <div className="flex flex-col space-y-1">
                        <span className="border-b w-32 text-end"> {detail.shipping_fee?.toLocaleString("vi-VN")}</span>
                    </div>
                </div>
            }
        </div >
    )
})