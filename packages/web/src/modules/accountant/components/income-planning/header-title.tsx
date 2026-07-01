import { useTranslation } from "react-i18next";

export const HeaderTitle = () => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    return <div className="flex w-full bg-white flex-row h-[44px] flex-none border-b items-center font-medium text-lmd text-gray-700">
        <div className="w-[130px] flex px-3">{t("status")}</div>
        <div className="w-[100px] flex px-3">{t("overdue")}</div>
        <div className="w-[100px] flex px-3">{t("deadline")}</div>
        <div className="w-[100px] px-3 flex">{t("actual_receipt")}</div>
        <div className="w-[135px] px-3 flex">{t("code_refference")}</div>
        <div className="flex-[4] px-3 flex">{t("payer_name")}</div>
        <div className="w-[130px] px-3 flex">{t("receivables")}</div>
        <div className="w-[180px] px-3 flex "></div>
    </div>
}