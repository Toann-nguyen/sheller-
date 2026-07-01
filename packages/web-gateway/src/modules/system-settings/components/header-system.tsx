import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SideMenuMobieHeader } from "./side-menu-mobie";

export const HeaderSystem = () => {
    const [t,] = useTranslation("login");
    const navigate = useNavigate();
    const [active, setActive] = useState(false);

    return <div className=" w-full">
        <div className=" w-full h-[56px] px-4 text-white bg-[#058C52] flex  items-center max-md:justify-between md:px-7">
            <button onClick={() => { navigate("/"); scrollTo(0, 0) }}
                className="font-semibold text-4xl">{"INFINITLAB"}</button>
            <div className=" max-md:hidden flex  w-full md:pl-5 md:space-x-3 lg:space-x-7  lg:pl-10 ">
                <div className=" flex space-x-1 font-mediumc items-center whitespace-nowrap">
                    <span>{"OWS"}</span>
                    <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                </div>
                <div className=" flex space-x-1 font-mediumc items-center whitespace-nowrap">
                    <span> {t("discover")}</span>
                    <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                </div>
                <div className=" flex space-x-1 font-mediumc items-center whitespace-nowrap">
                    <span> {t("help")}</span>
                    <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                </div>
                <button className=" text-white bg-orange-400 rounded-full px-3 py-1 hover:bg-orange-300 whitespace-nowrap">{t("vip")}</button>
            </div>
            <div className="flex space-x-6 items-center max-md:hidden">
                <IconBase icon="cart-outline" color={"currentColor"} size={20} />
                <div className=" w-[1px] h-[17px] bg-white " />
                <button className=" border rounded-full">
                    <IconBase className={" "} icon="profile-outline" color={"currentColor"} size={20} />
                </button>
            </div>
            <div className=" md:hidden space-x-3 ">
                <IconBase icon="profile-outline" color={Colors.white} size={28} />
                <button className="" onClick={() => setActive(!active)}>
                    <IconBase icon="more-outline" color={Colors.white} size={28} />
                </button>
            </div>
        </div>
        <SideMenuMobieHeader active ={active} setActive={setActive} />
    </div>

}
