import { Dropdown } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { useStINFINITLAB } from "web-gateway-store";
import DropdownCompany from "./dropdown-company";
import { ProfileUser } from "./profile-user";
import { SideMenuMobieHeader } from "./side-menu-mobie";

export const HeaderPages = observer(() => {
    const [t,] = useTranslation("login");
    const navigate = useNavigate();
    const [active, setActive] = useState(false);
    const { sessionStore } = useStINFINITLAB();
    const [isActiveDropdonw, setActiveDropdonw] = useState<boolean>(false);
    const [isActiveProfile, setActiveProfile] = useState<boolean>(false);
    const [isActiveProfile1, setActiveProfile1] = useState<boolean>(false);

    return <div className=" w-full absolute">
        <div className=" w-full h-[56px] px-4 text-white bg-[#058C52] flex  items-center max-md:justify-between md:px-7">
            <button onClick={() => { navigate("/"); scrollTo(0, 0) }}
                className="font-semibold text-4xl">{"INFINITLAB"}</button>
            <div className=" max-md:hidden flex  w-full md:pl-5 md:space-x-3 lg:space-x-7  lg:pl-10 ">
                <Dropdown
                    overlayStyle={{ zIndex: 99999 }}
                    placement="bottomRight"
                    trigger={['click']}
                    overlay={<DropdownCompany setActiveDropdonw={setActiveDropdonw}
                    />}
                    open={isActiveDropdonw}
                    onOpenChange={(value) => setActiveDropdonw(value)}
                >
                    <button
                        onClick={() => setActiveDropdonw(!isActiveDropdonw)}
                        autoFocus={isActiveDropdonw}
                        className=" flex space-x-1 font-mediumc items-center whitespace-nowrap">
                        <button className=""> {sessionStore.profile?.company.name}</button>
                        <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                    </button>
                </Dropdown>
                <div className=" flex space-x-1 font-mediumc items-center whitespace-nowrap">
                    <span> {t("discover")}</span>
                    <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                </div>
                <div className=" flex space-x-1 font-mediumc items-center whitespace-nowrap">
                    <span> {t("help")}</span>
                    <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                </div>
                {sessionStore.order_success &&
                    <button
                        // onClick={() => { navigate(`/pages/purchased/upgrade/${sessionStore.order_success.products![0].package.id}`) }}
                        className=" text-white bg-orange-400 rounded-full px-3 py-1 hover:bg-orange-300 whitespace-nowrap">{t("vip")}</button>}

            </div>
            <div className="flex space-x-6 items-center max-md:hidden">
                {/* <IconBase icon="cart-outline" color={"currentColor"} size={20} />
                <div className=" w-[1px] h-[17px] bg-white " /> */}
                <Dropdown
                    overlayStyle={{ zIndex: 99999 }}
                    placement="bottomRight"
                    trigger={['click']}
                    overlay={<ProfileUser setActiveDropdonw={setActiveProfile} />}
                    open={isActiveProfile}
                    onOpenChange={(value) => setActiveProfile(value)}
                    arrow
                >
                    <button
                        onClick={() => setActiveProfile(!isActiveProfile)}
                        autoFocus={isActiveProfile}
                        className="   flex space-x-1 font-mediumc items-center whitespace-nowrap">
                        <button className=" w-[32px] h-[30px] rounded-full bg-orange-400  self-center"> {sessionStore.users?.name!.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase()}</button>
                        <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                    </button>
                </Dropdown>
            </div>
            <div className=" md:hidden space-x-3 flex flex-row ">
                <Dropdown
                    overlayStyle={{ zIndex: 99999 }}
                    placement="bottomRight"
                    trigger={['click']}
                    overlay={<ProfileUser setActiveDropdonw={setActiveProfile1} />}
                    open={isActiveProfile1}
                    onOpenChange={(value) => setActiveProfile1(value)}
                    arrow
                >
                    <button
                        onClick={() => setActiveProfile1(!isActiveProfile1)}
                        autoFocus={isActiveProfile1}
                        className="   flex space-x-1 font-mediumc items-center whitespace-nowrap">
                        <button className=" w-[30px] h-[30px] rounded-full bg-orange-400  self-center text-lxs"> {sessionStore.users?.name!.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase()}</button>
                        <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                    </button>
                </Dropdown>
                <button className="" onClick={() => setActive(!active)}>
                    <IconBase icon="more-outline" color={Colors.white} size={28} />
                </button>
            </div>
        </div>
        <SideMenuMobieHeader active={active} setActive={setActive} />
    </div>

})
