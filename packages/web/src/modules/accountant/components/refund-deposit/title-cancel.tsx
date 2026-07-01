import { useTranslation } from "react-i18next"

export const TitleCancel = () => {
    const { t } = useTranslation("accountant", { keyPrefix: "refund_deposit" })

    return (
        <div className="flex flex-row gap-2 text-lmd font-medium border-b border-gray-100">
            <span className="flex-1 p-3 ">{t("order_or_contract")}</span>
            <span className="flex-1 p-3 ">{t("overdue")}</span>
            <span className="flex-1 p-3 ">{t("deposit_deadline")}</span>
            <span className="flex-1 p-3 ">{t("actual_deposit")}</span>
            <span className="flex-1 p-3 ">{t("record_cancellation")}</span>
            <span className="flex-1 p-3 ">{t("buyer")}</span>
            <span className="flex-1 p-3 ">{t("value")}</span>
            <span className="flex-1 p-3 ">{t("deposit_amount")}</span>
        </div>
    )
}
