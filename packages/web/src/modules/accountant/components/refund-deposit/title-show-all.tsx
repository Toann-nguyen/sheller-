import { useTranslation } from "react-i18next"

export const TitleShowAll = () => {
    const { t } = useTranslation("accountant", { keyPrefix: "refund_deposit" })

    return (
        <div className="flex flex-row gap-2 text-lmd font-medium border-b border-gray-100">
            <span className="flex-1 p-3 ">{t("status")}</span>
            <span className="flex-1 p-3 ">{t("order_or_contract")}</span>
            <span className="flex-1 p-3 ">{t("deposit_real_day")}</span>
            <span className="flex-1 p-3 ">{t("refund_real_day")}</span>
            <span className="flex-1 p-3 ">{t("record_cancellation")}</span>
            <span className="flex-1 p-3 ">{t("value")}</span>
            <span className="flex-1 p-3 ">{t("deposit_amount")}</span>
            <span className="w-[108px]"></span>
        </div>
    )
}
