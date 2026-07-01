import { useTranslation } from "react-i18next";

export const HeaderTitleExpensePlan = () => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    return <div className="flex w-full bg-white flex-row h-[44px] flex-none border-b items-center font-medium text-lmd text-gray-700">
        <div className="w-[130px] flex px-3">{t("status")}</div>
        <div className="w-[100px] flex px-3">{t("overdue")}</div>
        <div className="w-[100px] flex px-3">{t("plan")}</div>
        <div className="w-[100px] px-3 flex">{t("expense_date")}</div>
        <div className="flex-1 px-3 flex">{t("beneficiary_organization")}</div>
        <div className="w-[130px] px-3 flex">{t("money_amount")}</div>
        <div className="w-[180px] px-3 flex "></div>
    </div>
}