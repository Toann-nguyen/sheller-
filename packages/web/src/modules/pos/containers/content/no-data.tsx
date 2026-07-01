import { useTranslation } from "react-i18next"
import { ButtonBase } from "web-components"

export const NoData = () => {
    const { t, i18n, ready } = useTranslation("pos")

    return <div className="w-full h-full flex flex-col justify-center items-center space-y-2">
        <img src="./images/no-data.png" />
        <span>{t("order_not_product")} </span>
        <ButtonBase
            onClick={() => {
                window.eventEmiter.emit('eventSearchProduct')
            }
            }
            template="ActionGreenOutline"
            label={t("add_product_now")!}
            size="xs"
            iconLeft="add-outline"
            className="flex-none"
        />
    </div>
}