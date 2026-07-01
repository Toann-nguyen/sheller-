import { useTranslation } from "react-i18next";

export const HeaderTitleReceipt = () => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    return <div className="flex w-full bg-white flex-row h-[44px] flex-none border-b items-center font-medium text-lmd text-gray-700 px-3">
        <div className="flex-1 flex">{t("bill")}</div>
        <div className="flex-1 flex px-3">{t("buyer")}</div>
        <div className="flex-1 flex px-3">{t("payer_name_cash")}</div>
        <div className="flex-1 flex px-3">{t("actual_receipt")}</div>
        <div className="flex-1 flex px-3">{t("receivables")}</div>
        <div className="w-[150px] px-3 flex "></div>
    </div>
}