import { useTranslation } from "react-i18next";

export const HeaderTitle = () => {
    const [t, i18n, ready] = useTranslation('friend-queue');

    return <div className=" shadow-md flex w-full bg-white flex-row h-[44px] flex-none border-b items-center font-medium text-lmd text-gray-700">
        <div className="w-[10%] flex flex-none px-3">{t("#ID")}</div>
        <div className="w-[15%] px-3 flex flex-none">{t("time")}</div>
        <div className="w-[25%] px-3 flex flex-none">{t("customer")}</div>
        <div className="w-[25%] px-3 flex flex-none">{t("zalo/fb")}</div>
        <div className="w-[20%] px-3 flex flex-none">{t("status")}</div>
        <div className=' w-[5%] self-end text-end  '>
        </div>
    </div>
}