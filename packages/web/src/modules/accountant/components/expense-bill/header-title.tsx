import { useTranslation } from "react-i18next";

export const HeaderTitleExpense = () => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    return <div className="flex w-full bg-white flex-row h-[44px] flex-none border-b items-center font-medium text-lmd text-gray-700">
        <span className="min-w-[150px] px-3">{t('status')}</span>
        <div className="w-1/4 flex px-3">{t("expense_voucher_code")}</div>
        <div className="w-1/4 flex px-3">{t("expense_date")}</div>
        <div className="w-1/4 flex px-3">{t("code_refference")}</div>
        <div className="w-1/4 flex px-3">{t("beneficiary")}</div>
        <div className="w-1/4 flex px-3">{t("money_amount")}</div>
        <div className="w-[108px] flex-none px-3">{t("allocation")}</div>
        <div className="w-[140px] px-3 flex-none "></div>
    </div>
}