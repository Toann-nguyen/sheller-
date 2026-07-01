import classNames from "classnames";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { InfoCompany } from "src/modules/home/components/info-company";

export const FooterBlackHomeContainer = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "footer" });
    const navigate = useNavigate();
    const data = [
        {
            id: 1,
            label: "ores",
            info: [
                {
                    id: 1,
                    title: t("adress_ORES1"),
                    onClick: () => { },
                },
                {
                    id: 2,
                    title: t("address_ORES2"),
                    onClick: () => { },
                },
                {
                    id: 3,
                    title: t("phone_ORES"),
                    onClick: () => { },
                },
                {
                    id: 4,
                    title: t("email_ORES"),
                    onClick: () => { },
                },

            ]
        },
        {
            id: 2,
            label: t("product"),
            info: [
                {
                    id: 1,
                    title: t("ORES_Ultimate"),
                    onClick: () => {
                        navigate("/product/ultimate")
                        scrollTo(0, 0);
                    },
                },
                {
                    id: 2,
                    title: t("ORES_Pos"),
                    onClick: () => {
                        navigate("/product/pos")
                        scrollTo(0, 0);
                    },
                },
                {
                    id: 3,
                    title: t("ORES_Telesale"),
                    onClick: () => {
                        navigate("/product/telesale")
                        scrollTo(0, 0);
                    },
                },
                {
                    id: 4,
                    title: t('ORES_Center'),
                    onClick: () => {
                        navigate("/product/center")
                        scrollTo(0, 0);
                    },
                },
                {
                    id: 5,
                    title: t('Social_Hub'),
                    onClick: () => {
                        navigate("/product/social")
                        scrollTo(0, 0);
                    },
                },

            ]
        },
        {
            id: 8,
            label: t("solution"),
            info: [
                {
                    id: 1,
                    title: t("distribution_network"),
                    onClick: () => {
                        navigate("/solution/distribution")
                        scrollTo(0, 0);
                    },
                },
                {
                    id: 2,
                    title: t("health_facilities"),
                    onClick: () => {
                        navigate("/solution/health")
                        scrollTo(0, 0);
                    },
                },
                {
                    id: 3,
                    title: t("education_overview"),
                    onClick: () => {
                        navigate("/solution/edu")
                        scrollTo(0, 0);
                    },
                },
                {
                    id: 4,
                    title: t('digital_conversion'),
                    onClick: () => {
                        navigate("/solution/digital")
                        scrollTo(0, 0);
                    },
                },
                {
                    id: 5,
                    title: t('business'),
                    onClick: () => {
                        navigate("/solution/business")
                        scrollTo(0, 0);
                    },
                },

            ]
        },
        {
            id: 4,
            label: t("store"),
            info: [
                {
                    id: 1,
                    title: t("pos_machine"),
                    onClick: () => { window.open('https://store.ores.vn') },
                },
                {
                    id: 2,
                    title: t("rfid_machine"),
                    onClick: () => { window.open('https://store.ores.vn') },
                },
                {
                    id: 3,
                    title: t("barcode_machine"),
                    onClick: () => { window.open('https://store.ores.vn') },
                },
                {
                    id: 4,
                    title: t("printer_machine"),
                    onClick: () => { window.open('https://store.ores.vn') },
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
                    onClick: () => { window.open('https://academy.ores.vn') },
                },
                {
                    id: 2,
                    title: t("use"),
                    onClick: () => { window.open('https://docs.ores.vn') },
                },
                {
                    id: 3,
                    title: t("support"),
                    onClick: () => { window.open('http://support.cloudworks.vn/') },
                },
                {
                    id: 4,
                    title: InfoCompany.PHONE_NUMBER,
                    onClick: () => { },
                },

            ]
        },
        // {
        //     id: 3,
        //     label: t("power"),
        //     info: [
        //         {
        //             id: 1,
        //             title: t("Introducing_ORES_Vietnam"),
        //             onClick: () => { },
        //         },
        //         {
        //             id: 2,
        //             title: t("Utilization"),
        //             onClick: () => { },
        //         },
        //         {
        //             id: 3,
        //             title: t("Terms_of_use"),
        //             onClick: () => {
        //                 navigate("/terms_of_use");
        //                 scrollTo(0, 0);
        //             },
        //         },
        //         {
        //             id: 4,
        //             title: t("privacy_policy"),
        //             onClick: () => {
        //                 navigate("/privacy_policy");
        //                 scrollTo(0, 0);
        //             },
        //         },
        //         {
        //             id: 5,
        //             title: t("medias"),
        //             onClick: () => { },
        //         },

        //     ]
        // },



        // {
        //     id: 5,
        //     label: t("about_Ores"),
        //     info: [
        //         {
        //             id: 1,
        //             title: t("Introducing_ORES_Vietnam"),
        //             onClick: () => { },
        //         },
        //         {
        //             id: 2,
        //             title: t("Utilization"),
        //             onClick: () => { window.open('https://www.topcv.vn/cong-ty/cong-ty-co-phan-ows-viet-nam/6195.html') },
        //         },
        //         {
        //             id: 3,
        //             title: t("company"),
        //             onClick: () => { },
        //         },
        //         {
        //             id: 4,
        //             title: t("Terms_of_use"),
        //             onClick: () => {
        //                 navigate("/terms_of_use");
        //                 scrollTo(0, 0);
        //             },
        //         },
        //         {
        //             id: 5,
        //             title: t("privacy_policy"),
        //             onClick: () => {
        //                 navigate("/privacy_policy");
        //                 scrollTo(0, 0);
        //             },
        //         },
        //         {
        //             id: 6,
        //             title: t("medias"),
        //             onClick: () => { },
        //         },

        //     ]
        // },
    ]


    return <div className="w-full text-white">
        <div className="md:pt-20 pt-5  w-full flex justify-center md:px-[70px] xl:px-0 px-4 bg-gray-900  ">
            <div className="max-w-[1200px]  w-full  flex flex-col">
                <span className="pb-[50px] font-bold text-4xl" >ORES</span>
                <div className=" pb-[60px] w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-8 gap-x-4 lg:gap-y-0 gap-y-[50px]">
                    {data.map((item, index) => <div
                        key={index}
                        className="text-start  flex flex-col space-y-4 lg:space-y-6 text-lxs md:text-llg">
                        <button className=" text-start uppercase   font-medium text-llg md:text-xl">{item.label}</button>
                        {item.info.map(((temp, i) => <button
                            onClick={temp.onClick}
                            key={i}
                            className={classNames("text-start hover:underline underline-offset-2 ", { "pt-4": temp.id === 1 })}>{temp.title}</button>
                        ))}
                    </div>)}
                </div>
            </div>
        </div>
        <div className=" w-full h-full lg:h-[100px] bg-gray-700 flex  justify-center  lg:px-[70px]">
            <div className=" lg:text-llg text-lmd lg:py-0 py-[30px] lg:space-y-0 space-y-8 w-full lg:w-[1200px] items-center flex lg:space-x-20 space-x-0 flex-col lg:flex-row">
                <button className=" whitespace-nowrap ">© {moment().year()} ORES, Inc.</button>
                <button className=" whitespace-nowrap ">{t("vietnames")}</button>
                <button
                    onClick={() => {
                        navigate("/privacy_policy")
                        scrollTo(0, 0);
                    }}
                    className="whitespace-nowrap hover:underline underline-offset-2">{t("terms_privacy")}</button>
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

    </div >

}