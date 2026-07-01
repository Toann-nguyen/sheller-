import { useTranslation } from "react-i18next"

export const NoDataInChart = () => {
    const {t, i18n, ready} = useTranslation("shipping", {keyPrefix: "shipping_overview"})
    return <div className="w-full h-[315px] flex justify-center  text-gray-300">
        <div className=" flex flex-col items-center justify-center">
            <img src='/images/app/not-found.jpg' className='w-32 h-32' />
            <span> {t("no_data")}</span>
        </div>
    </div>


}