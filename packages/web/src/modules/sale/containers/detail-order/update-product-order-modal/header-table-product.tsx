import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const HeaderTableProduct = observer(() => {
    const [t, i18n, ready] = useTranslation('contracts');

    return (
        <div className="mt-1 w-full h-[44px] flex flex-row flex-none items-center bg-gray-50 px-3 py-[6px]">
            <div className="w-4/12 ">
                <span className="font-medium text-lmd text-black capitalize ">{t("categories")}</span>
            </div>
            <div className="w-8/12 flex ">
                <div className="w-4/12 flex justify-end ">
                    <span className="font-medium text-lmd text-black">{t("unit")}</span>
                </div>
                <div className="w-4/12 flex justify-end  ">
                    <span className="font-medium text-lmd text-black">{t("quantity")}</span>
                </div>
                <div className="w-4/12 flex justify-end ">
                    <span className="font-medium text-lmd text-black">{t("price_unit")}</span>
                </div>
                <div className="w-4/12 flex justify-end ">
                    <span className="font-medium text-lmd text-black">{t("total")}</span>
                </div>
                <div className="w-10  flex justify-end">
                </div>
            </div>
        </div>
    )
})