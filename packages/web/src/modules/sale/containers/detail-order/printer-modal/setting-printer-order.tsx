import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const SettingPrinterOrderContainer = observer(() => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");

    return (
        <div className=" w-[315px] h-[548px]">
            <div className="px-3 py-2.5 bg-gray-50">{t("conlect_money")}</div>

        </div>
    )
})
