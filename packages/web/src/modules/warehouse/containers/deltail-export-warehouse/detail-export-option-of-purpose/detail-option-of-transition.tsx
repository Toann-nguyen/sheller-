import { SHIPPING_TYPE_EXPORT } from "core-model";
import { useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { RadioGroup } from "web-components";
import { SelectCreatorOrderWarehouseContainer, SelectCreatorShippingPartnerWarehouseContainer } from "web-container";
interface Iprop {
}
export const DetailOptionOfTransition = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext()

    const dataTransition = [
        { value: SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR, label: t('shipping_partner') },
        { value: SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_WAREHOUSE_USER, label: t('user_warehouse') },
    ]

    return (
        <div className="w-full " >
            <span className="font-medium text-md mb-[6px]">{t("shipping_for")}:</span>
            <RadioGroup size="xs" data={dataTransition}
                value={detail.shipping_type}
                primary
                disabled
            />
            {detail.shipping_type === SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR &&
                <>
                    <SelectCreatorShippingPartnerWarehouseContainer
                        disabled
                        label={t('choose_shipping_partner') || ''}
                        placeholder={t('enter_shipping_partner_name') || ''}
                        value={detail.ship_by_vendor_info}
                    />
                    <div className="flex flex-row space-x-2 mt-2 w-[250px]">
                        <span className="text-black flex-none font-medium">{t("transport_fee")}: </span>
                        <div className="flex flex-col space-y-1">
                            <span className="border-b w-32 text-end">{detail.shipping_fee?.toLocaleString('vi-VN')}</span>
                        </div>
                    </div>
                </>
            }
            {detail.shipping_type === SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_WAREHOUSE_USER &&
                <div className="flex ">
                    <span className='w-[100px] flex-none font-normal text-md text-black'>{t('user_warehouse')}:</span>
                    <div className="flex flex-col">
                        <SelectCreatorOrderWarehouseContainer
                            disabled
                            label={t('user_warehouse') || ''}
                            item={detail.ship_by_user_info}
                            warehouse_id={detail.warehouse?.id}
                        />
                    </div>
                </div>
            }
        </div>
    )
})