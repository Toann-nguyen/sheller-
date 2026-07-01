import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const EmtyShippingPartner = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    return (
        <div className="flex w-full h-full flex-col items-center justify-center sticky top-0">
            <IconBase icon="delivery-outline" size={100} color={Colors.gray[300]} />
            <span className="text-gray-500 text-lg">{t("emty_shipping_partner")}</span>
        </div>
    )
})