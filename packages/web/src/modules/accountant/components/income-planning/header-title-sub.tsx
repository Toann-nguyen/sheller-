import { useTranslation } from "react-i18next";

export const HeaderTitleSub = () => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    return <div className="flex w-full bg-white flex-row h-[44px] flex-none border-b items-center font-medium text-lmd text-gray-700">
        <div className="flex-1 flex px-3">{t("overdue")}</div>
        <div className="flex-1 flex px-3">{t("deadline")}</div>
        <div className="flex-1 px-3 flex">{t("code_refference")}</div>
        <div className="flex-1 px-3 flex">{t("buyer")}</div>
        <div className="flex-1 px-3 flex">{t("receivables")}</div>
        <div className="w-[180px] px-3 flex "></div>
    </div>
}