import { useTranslation } from 'react-i18next';

export const TempReceiptTableTitle = () => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });

    return (
        <div className="flex w-full flex-row h-[44px] flex-none border-b items-center font-medium text-lmd text-gray-700">
            <div className="w-[107px] flex px-3">{t("overdue")}</div>
            <div className="flex-[2] px-3 flex">{t("buyer")}</div>
            <div className="flex-1 px-3 flex">{t("actual_receipt")}</div>
            <div className="flex-1 px-3 flex">{t("receivables")}</div>
            <div className="flex-[0.5] px-3 ">{ }</div>
            <div className="w-[180px] px-3 flex "></div>
        </div>
    )
}
