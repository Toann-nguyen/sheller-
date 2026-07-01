import { useTranslation } from 'react-i18next';

export const TempExpenseTableTitle = () => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });

    return (
        <div className="flex w-full bg-platinum-100 flex-row h-[44px] flex-none border-b items-center font-medium text-lmd text-gray-700">
            <div className="w-14 flex flex-none px-3">{"STT"}</div>
            <div className="w-[15%] flex-none px-3">{t("created_at")}</div>
            <div className="w-[15%] flex-none px-3 ">{t("expense_amount")}</div>
            <div className="w-[20%] flex-none px-3 ">{t("beneficiary")}</div>
            <div className="w-[15%] flex-none px-3 ">{t("status")}</div>
            <div className="w-[15%] flex-none px-3 "></div>
        </div>
    )
}
