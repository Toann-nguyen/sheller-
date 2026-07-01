import { useTranslation } from 'react-i18next';

export const OrderTableTile = () => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });

    return (
        <div className="flex w-full bg-platinum-100 flex-row h-[44px] flex-none border-b items-center font-medium text-lmd text-gray-700">
            <div className="w-14 flex flex-none px-3">{"STT"}</div>
            <div className="w-[15%] flex-none px-3">{t("order_code")}</div>
            <div className="w-[15%] flex-none px-3">{t("created_at")}</div>
            <div className="w-[15%] flex-none px-3 ">{t("collected")}</div>
            <div className="w-[15%] flex-none px-3 ">{t("money_not_set_plan")}</div>
            <div className="w-[15%] flex-none px-3 ">{t("buyer")}</div>
            <div className="w-[15%] flex-none px-3 "></div>
        </div>
    )
}
