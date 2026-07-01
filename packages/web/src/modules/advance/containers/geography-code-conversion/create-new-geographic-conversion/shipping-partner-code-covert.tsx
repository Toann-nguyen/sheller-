import { useGeographyCodeOcnvertionContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ItemShippingPartnerGsoCode } from "src/modules/advance/components/geography-code-conversion/item-shipping-partner-gso-code";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SelectShippingPartnerVarient1 } from "web-container";

export const ShippingParterSelectToConvert = observer(() => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const { data } = useGeographyCodeOcnvertionContext()
    const onSelectShippingPartner = (item) => {
        data.shipping_partner_selected = [item]
    }

    useEffect(() => {
        data.dataImportFromExcell = []
    }, [data.shipping_partner_selected])

    return (
        <div className="flex flex-col flex-[2]">
            <div className="flex h-[40px] flex-none flex-row justify-between items-center px-3 border-b border-gray-100">
                <span className="text-lmd">{t("list_shipping_partner")}</span>
                <div className="">
                    <SelectShippingPartnerVarient1
                        excludeIds={data.shipping_partner_selected?.map(el => el.id!)}
                        onSelect={(item) => {
                            onSelectShippingPartner(item)
                        }}
                    />
                </div>
            </div>
            {data.shipping_partner_selected && data.shipping_partner_selected?.length == 0 && <div className="w-full min-h-[440px] flex flex-col items-center justify-center">
                <IconBase
                    size={40}
                    icon="delivery-outline"
                    color={Colors.gray[300]}
                />
                <span className="text-lmd">{t("emty_gso_per_shipping_partner")}</span>
            </div>}
            {data.shipping_partner_selected && data.shipping_partner_selected?.length > 0 &&
                <div className="w-full h-full flex flex-row">
                    {data.shipping_partner_selected?.map((item, index) => (
                        <ItemShippingPartnerGsoCode key={index} item={item} />
                    ))}
                </div>
            }
        </div>
    )
})