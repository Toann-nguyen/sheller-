import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { IconBase } from "web-components";

export const HeaderStoreContainer = () => {
    const [t,] = useTranslation("store", { keyPrefix: "header" });
    const navigate = useNavigate();

    return <div className=" w-full bg-[#fa5430] h-24 fixed top-0 left-0 z-10 justify-center flex px-4">
        <div className=" w-full h-full max-w-[1200px]  py-[17px] flex text-white justify-between">
            <div className="w-full flex">
                <div onClick={() => { navigate('/'); }} className="flex flex-col cursor-pointer ">
                    <span className=" uppercase text-4xl font-semibold ">{t("ores")}</span>
                    <div className="bg-white text-[#fa5430] w-full font-medium flex justify-center items-center rounded-sm ">{t("store")} </div>
                </div>
                <div className=" ml-5">
                    <div className="max-lg:hidden flex bg-[#f29266] px-2 py-2  space-x-2  items-center rounded-md ">
                        <IconBase icon="more-outline" color={"currentColor"} size={"16px"} />
                        <span className=" font-medium uppercase">{t("menu")}</span>
                    </div>
                </div>

                <div className="max-md:hidden ml-2.5 flex flex-col">
                    <div className=" relative px-3 w-[300px] lg:w-[467px] h-[36px] bg-white rounded text-black">
                        <IconBase icon="search-outline" className={" absolute left-2 top-2.5"} size={16} />
                        <input className=" pl-4 w-full h-full focus:outline-none" placeholder="Tìm kiếm (❁´◡`❁) " />
                    </div>
                    <div className=" pt-2 flex space-x-4 text-lxs">
                        <span>{t("printer1")}</span>
                        <span>{t("printer2")}</span>
                        <span>{t("printer3")}</span>
                        <span>{t("printer4")}</span>
                    </div>
                </div>
                <div className="ml-5 flex items-center max-lg:hidden">
                    <button className="flex px-4 py-2 rounded-full space-x-2 border items-center">
                        <IconBase icon="call" color={"currentColor"} size={"16px"} />
                        <span className="">{"1900.161262"}</span>
                    </button>
                </div>
            </div>

            <div className="flex space-x-[29px] items-center">
                <button onClick={() => { window.open('https://ores.vn', '_self') }}><IconBase icon="home-outline" color={"currentColor"} size={"24px"} /> </button>
                <IconBase icon="cart-outline" color={"currentColor"} size={"24px"} />
                <button onClick={() => { navigate('/login'); window.scrollTo(0, 0) }} className=" hover:underline underline-offset-4 px-3 rounded-sm whitespace-nowrap">{t("signup")}</button>
            </div>
        </div>
    </div>
}