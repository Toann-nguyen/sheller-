import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export const LoginFooter = () => {
    const [t, i18n, ready] = useTranslation("login");
    const navigation = useNavigate();
    return (
        <div className="flex flex-col w-full">
            <div className="bg-gray-50 w-full h-[260px] px-[136px] pt-10 flex flex-row justify-between gap-2 border-b-[1px]">
                <div className="flex flex-col flex-1 space-y-3">
                    <span className="text-lxs font-medium text-gray-700">{t("care_customer")}</span>
                    <div className="flex flex-col space-y-1.5">
                        <span className="text-lsm text-gray-500 font-normal">{t("help_center")}</span>
                        <span className="text-lsm text-gray-500 font-normal">{t("using_indication")}</span>
                        <span className="text-lsm text-gray-500 font-normal">{t("maintain_operation_policy")}</span>
                    </div>
                </div>
                <div className="flex flex-col flex-1 space-y-3">
                    <span className="text-lxs font-medium text-gray-700">{t("about_ores")}</span>
                    <div className="flex flex-col space-y-1.5">
                        <span className="text-lsm text-gray-500 font-normal">{t("introduce_ores")}</span>
                        <span className="text-lsm text-gray-500 font-normal">{t("recruitment")}</span>
                        <span className="text-lsm text-gray-500 font-normal">{t("use_of_term")}</span>
                        <a onClick={() => navigation("/privacy")} className="cursor-pointer">
                            <span className="text-lsm text-gray-500 font-normal">{t("securities_policy")}</span>
                        </a>
                        <span className="text-lsm text-gray-500 font-normal">{t("media")}</span>
                    </div>
                </div>
                <div className="flex flex-col flex-1 space-y-3">
                    <div className="flex flex-col space-y-3">
                        <span className="text-lxs font-medium text-gray-700">{t("payment")}</span>
                        <div className="flex flex-row flex-wrap gap-2">
                            <a className="">
                                <img className="w-[48px] h-[23px]" src="/images/app/login/visa1.png" />
                            </a>
                            <a className="">
                                <img className="w-[48px] h-[23px" src="/images/app/login/jcb1.png" />
                            </a>
                            <a className="">
                                <img className="w-[48px] h-[23px]" src="/images/app/login/master-card.png" />
                            </a>
                            <a className="">
                                <img className="w-[48px] h-[23px]" src="/images/app/login/Paypal.png" />
                            </a>
                        </div>
                    </div>
                    <div className="flex flex-col space-y-3">
                        <span className="text-lxs font-medium text-gray-700">{t("shipping_partner")}</span>
                        <div className="flex flex-row flex-wrap gap-2">
                            <a className="">
                                <img className="w-[48px] h-[23p]" src="/images/app/login/vietnam-post.png" />
                            </a>
                            <a className="">
                                <img className="w-[48px] h-[23p]" src="/images/app/login/ghtk.png" />
                            </a>
                            <a className="">
                                <img className="w-[48px] h-[23p]" src="/images/app/login/ghn.png" />
                            </a>
                            <a className="">
                                <img className="w-[48px] h-[23p]" src="/images/app/login/vietnam-post.png" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col flex-1 space-y-3">
                    <span className="text-lxs font-medium text-gray-700">{t("follow_on")}</span>
                    <div className="flex flex-col space-y-1.5">
                        <div className="flex flex-row items-center space-x-1">
                            <img className="w-[15px] h-[15px]" src="/images/app/login/facebook.png" />
                            <span className="text-lsm text-gray-500 font-normal">Facbook</span>
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <img className="w-[15px] h-[15px]" src="/images/app/login/tiktok.png" />
                            <span className="text-lsm text-gray-500 font-normal">Tik tok</span>
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <img className="w-[15px] h-[15px]" src="/images/app/login/linkedin.png" />
                            <span className="text-lsm text-gray-500 font-normal">LinkeddIN</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col flex-1 space-y-3">
                    <span className="text-lxs font-medium text-gray-700">{t("download")}</span>
                    <div className="flex flex-row gap-3">
                        <img className="w-[80px] h-[80px]" src="/images/app/login/QR-code.png" />
                        <div className="flex flex-col gap-1">
                            <img className="w-[84px] h-[29px]" src="/images/app/login/app-store.png" />
                            <img className="w-[84px] h-[29px]" src="/images/app/login/google-play.png" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-row justify-between bg-gray-50 w-full px-[136px] pt-5">
                <span className="text-lxs">{t("coppyright")}</span>
                <div className="flex flex-col items-end space-y-1.5">
                    <span className="text-lxs font-medium text-gray-700">{t("download")}</span>
                    <div className="flex flex-col items-end">
                        <span className="text-lxs font-normal text-gray-500">Hà Nội: 14 Nguyễn Cảnh Dị, Phường Đại Kim, Quận Hoàng Mai, Hà Nội, Việt Nam.</span>
                        <span className="text-lxs font-normal text-gray-500">Tokyo: 〒230-0062, Kanagawa, Yokohama,Tsurumi-ku, Toyookachō, 34-18 Hermitage 103</span>
                        <span className="text-lxs font-normal text-gray-500">024.730.959.95</span>
                        <span className="text-lxs font-normal text-gray-500">info@ores.vn</span>
                    </div>
                </div>
            </div>
        </div>
    )
}