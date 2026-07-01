import classNames from "classnames";
import { useTranslation } from "react-i18next";
import { InfoCompany } from "./info-company";

export const FooterBlackHomeContainer = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "footer" });

    const data = [
        {
            id: 1,
            label: "ores",
            info: [
                {
                    id: 1,
                    title: t("adress_ORES1"),
                },
                {
                    id: 2,
                    title: t("address_ORES2"),
                },
                {
                    id: 3,
                    title: t("phone_ORES"),
                },
                {
                    id: 4,
                    title: t("email_ORES"),
                },

            ]
        },
        {
            id: 2,
            label: t("power"),
            info: [
                {
                    id: 1,
                    title: t("academy_online"),
                },
                {
                    id: 2,
                    title: t("use"),
                },
                {
                    id: 3,
                    title: t("support"),
                },
                {
                    id: 4,
                    title: InfoCompany.PHONE_NUMBER,
                },

            ]
        },
        {
            id: 3,
            label: t("power"),
            info: [
                {
                    id: 1,
                    title: t("Introducing_ORES_Vietnam"),
                },
                {
                    id: 2,
                    title: t("Utilization"),
                },
                {
                    id: 3,
                    title: t("Terms_of_use"),
                },
                {
                    id: 4,
                    title: t("privacy_policy"),
                },
                {
                    id: 5,
                    title: t("medias"),
                },

            ]
        },
        {
            id: 4,
            label: t("store"),
            info: [
                {
                    id: 1,
                    title: t("Introducing_ORES_Vietnam"),
                },
                {
                    id: 2,
                    title: t("Utilization"),
                },
                {
                    id: 3,
                    title: t("Terms_of_use"),
                },
                {
                    id: 4,
                    title: t("privacy_policy"),
                },
                {
                    id: 5,
                    title: t("medias"),
                },

            ]
        },
        {
            id: 5,
            label: t("about_Ores"),
            info: [
                {
                    id: 1,
                    title: t("Introducing_ORES_Vietnam"),
                },
                {
                    id: 2,
                    title: t("Utilization"),
                },
                {
                    id: 3,
                    title: t("company"),
                },
                {
                    id: 4,
                    title: t("Terms_of_use"),
                },
                {
                    id: 5,
                    title: t("privacy_policy"),
                },
                {
                    id: 6,
                    title: t("medias"),
                },

            ]
        },
    ]


    return <div className="w-full text-white">
        <div className="md:pt-20 pt-5  w-full flex justify-center md:px-[70px] bg-gray-900  ">
            <div className="max-w-[1200px]  w-full xl:px-0 px-4 flex flex-col">
                <span className="pb-[50px] font-bold text-4xl" >ORES</span>
                <div className=" pb-[60px] w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-8 gap-x-4 lg:gap-y-0 gap-y-[50px]">
                    {data.map(item => <div className="text-start  flex flex-col space-y-4 lg:space-y-6 text-lxs md:text-llg">
                        <button className=" text-start uppercase   font-medium text-llg md:text-xl">{item.label}</button>
                        {item.info.map((temp => <button className={classNames("text-start hover:underline underline-offset-2 ", { "pt-4": temp.id === 1 })}>{temp.title}</button>))}
                    </div>)}
                </div>
            </div>
        </div>
        <div className=" w-full h-full lg:h-[100px] bg-gray-700 flex  justify-center  lg:px-[70px]">
            <div className=" lg:text-llg text-lmd lg:py-0 py-[30px] lg:space-y-0 space-y-8 w-full lg:w-[1200px] items-center flex lg:space-x-20 space-x-0 flex-col lg:flex-row">
                <button className=" whitespace-nowrap ">{t("inc")}</button>
                <button className=" whitespace-nowrap ">{t("vietnames")}</button>
                <button className="whitespace-nowrap hover:underline underline-offset-2">{t("terms_privacy")}</button>
                <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-6 justify-center items-center">
                    <div className="flex space-x-2">
                        <img src="/images/fb.png" className=" w-8 object-contain" />
                        <img src="/images/zl.png" className=" w-8 object-contain" />
                        <img src="/images/yt.png" className=" w-8 object-contain" />
                        <img src="/images/in.png" className=" w-8 object-contain" />
                    </div>
                    <div className="flex flex-row justify-center">
                        <a href="https://apps.apple.com/vn/app/ores-best-sale-platform/id1642284489?l=vi">
                            <img src="/images/logo-footer1.png" className="w-[131px] object-contain" />
                        </a>
                        <a href="https://play.google.com/store/apps/details?id=ows.com.vn">
                            <img src="/images/logo-footer.png" className=" w-[131px]  object-contain" />
                        </a>
                    </div>

                </div>
            </div>
        </div>

    </div>

}