import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"

export const NoDataShipping = () => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    return <div className="w-full text-gray-300  flex flex-col items-center justify-between">
        <IconBase icon="delivery-outline" size={"48px"} color={Colors.gray[300]} />
        <span >  {t("no_shipping")}  </span>
    </div>
}