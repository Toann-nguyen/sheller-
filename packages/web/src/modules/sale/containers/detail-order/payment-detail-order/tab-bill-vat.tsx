import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"

export const TabBillVAT = observer(() => {
    const [t, i18n, ready] = useTranslation("sale-order-detail")

    return <div className="w-full h-[200px] flex items-center justify-center">
        <span>{t("not_data")}</span>
    </div>
})