import { useTranslation } from "react-i18next";

export const HeaderScreen = () => {
    const [t, i18n, ready] = useTranslation('shipping_status_exchange');
    return (
        <div className="flex flex-row h-[48px] border-b border-gray-100 items-center px-3">
            <span className="text-md font-medium">{t("header")}</span>
        </div>
    )
}