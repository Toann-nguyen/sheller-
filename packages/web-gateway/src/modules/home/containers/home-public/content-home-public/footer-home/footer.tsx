import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export const FooterHomeContainer = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "footer" });
    const navigate = useNavigate();
    return <div className="  pt-10 w-full flex justify-center md:px-[70px]  ">
        <div className="lg:w-[1200px] max-sm:w-[343px] w-full max-sm:px-0 max-md:px-4 flex flex-col">
            <div className=" lg:space-y-0 md:space-y-7  md:flex-col lg:flex-row max-md:flex-col max-md:space-y-7 max-md:border-none  w-full flex border-b pb-5">
                <div className="lg:pb-0 md:pb-10 max-md:w-full max-md:space-y-2 w-1/4 flex flex-col space-y-4">
                    <span className="max-md:text-2xl text-4xl font-bold text-green-400">INFINITLAB</span>
                    <div className="max-md:space-x-2 flex space-x-6">
                        <img src="/images/store/facebook.png" className="max-md:w-5 max-md:h-5 w-[24px] h-[24px] object-cover" />
                        <img src="/images/store/tiktok.png" className="max-md:w-5 max-md:h-5 w-[24px] h-[24px] object-cover" />
                        <img src="/images/store/linkedin.png" className="max-md:w-5 max-md:h-5 w-[24px] h-[24px] object-cover" />
                    </div>
                </div>
                <div className="md:flex-row flex flex-col w-full">
                    <div className="md:w-1/3 max-md:w-full max-md:space-y-3 max-md:text-md w-1/4 flex flex-col space-y-6 text-llg">
                        <span className="font-medium uppercase">{t("customer_care")}</span>
                        <span className="text-gray-500">{t("hepl_center")}</span>
                        <span className="text-gray-500">{t("use")}</span>
                        <span className="text-gray-500">{t("care_policy")}</span>
                    </div>
                    <div className="md:w-1/3 max-md:pt-7  max-md:w-full max-md:space-y-3 max-md:text-md w-1/4 flex flex-col space-y-6 text-llg">
                        <span className="font-medium ">{t("about_INFINITLAB").toLocaleUpperCase()}</span>
                        <span className="text-gray-500">{t("Introducing_INFINITLAB_Vietnam")}</span>
                        <span className="text-gray-500">{t("Utilization")}</span>
                        <span onClick={() => { navigate("/terms_of_use") }} className="text-gray-500">{t("Terms_of_use")}</span>
                        <span className="text-gray-500">{t("privacy_policy")}</span>
                        <span className="text-gray-500">{t("medias")}</span>
                    </div>
                    <div className=" md:w-1/3 max-md:pt-7 max-md:w-full w-1/4 flex flex-col ">
                        <span className="md:hidden lg:block font-medium uppercase">{t("download_INFINITLAB")}</span>
                        <span className="lg:hidden sm:hidden font-medium uppercase">{t("dl_INFINITLAB")}</span>
                        <div className="space-x-2 flex pt-5">
                            <img src="/images/qr.png" className="max-md:w-[49px] max-md:h-[49px] w-[76px] h-[76px] object-cover" />
                            <div className="flex flex-col">
                                <img src="/images/logo-footer.png" className="max-md:w-[73px] max-md:h-[24px] w-[84px] h-[29px] object-cover" />
                                <img src="/images/logo-footer1.png" className=" max-md:w-[73px] max-md:h-[24px] w-[84px] h-[29px] object-cover" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <div className="md:pb-[70px] md:pt-10 max-md:w-full max-md:py-4 w-full flex justify-between lg:py-[30px]">
                <span className="max-md:hidden text-gray-500 text-lxs whitespace-nowrap">{t("copyright")}</span>
                <div className="max-md:text-start flex flex-col text-end text-md md:w-[282px] lg:w-full">
                    <span className="font-medium pb-3 uppercase">{t("name_INFINITLAB")}</span>
                    <span className="text-gray-500 ">{t("adress_INFINITLAB1")}</span>
                    <span className="text-gray-500 ">{t("address_INFINITLAB2")}</span>
                    <span className="text-gray-500 ">{t("phone_INFINITLAB")}</span>
                    <span className="text-gray-500 ">{t("email_INFINITLAB")}</span>
                </div>
            </div>
            <div className="md:hidden border-t py-5 flex justify-center text-center ">
                <span className=" text-gray-500 text-lxs">{t("copyright")}</span>
            </div>
        </div>
    </div>
}