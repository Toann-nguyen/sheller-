import { Dropdown } from "antd";
import classNames from "classnames";
import { useState } from "react";
import { Collapse } from 'react-collapse';
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { useStores } from "web-gateway-store";
import { ProfileUser } from "./profile-user";
export const SideInMobieMenu = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "header" })
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [openProduct, setOpenProduct] = useState(true);
    const [openSolution, setOpensolution] = useState(true);
    const [isActiveProfile, setActiveProfile] = useState<boolean>(false);
    const { sessionStore } = useStores();

    const dataProduct = [
        {
            id: 1,
            icon: "/images/selling.png",
            title: t("ORES_Ultimate"),
            description: t("ORES_Ultimate_desc"),
        },
        {
            id: 2,
            icon: "/images/cashier.png",
            title: t("ORES_Pos"),
            description: t("ORES_Pos_desc")
        },
        {
            id: 3,
            icon: "/images/telesales.png",
            title: t("ORES_Telesale"),
            description: t("ORES_Telesale_desc")
        },
        {
            id: 4,
            icon: "/images/classroom.png",
            title: t("ORES_Center"),
            description: t("ORES_Center_desc"),
            onclick: () => {

            }
        },
        {
            id: 5,
            icon: "/images/shopping.png",
            title: t("Social_Hub"),
            description: t("ORES_Social_Hub_desc")
        },
    ]
    const dataSolution = [
        {
            id: 1,
            icon: "/images/distribution.png",
            title: t("distribution_network"),
            description: t("desc_distribution_network"),
        },
        {
            id: 2,
            icon: "/images/medicalcenter.png",
            title: t("health_facilities"),
            description: t("desc_health_facilities")
        },
        {
            id: 3,
            icon: "/images/school.png",
            title: t("education_overview"),
            description: t("desc_education_overview")
        },
        {
            id: 4,
            icon: "/images/virtual.png",
            title: t("digital_conversion"),
            description: t("desc_digital_conversion"),

        },
        {
            id: 5,
            icon: "/images/school.png",
            title: t("business"),
        },


    ]
    const checkRouteSolution = (id) => {
        if (id === 1) {
            navigate('/solution/distribution')
        } else if (id === 2) {
            navigate('/solution/health')
        } else if (id === 3) {
            navigate('/solution/edu')
        } else if (id === 4) {
            navigate('/solution/digital')
        } else if (id === 5) {
            navigate('/solution/business')
        }
        window.scrollTo(0, 0)
        setOpen(false)
    }
    const checkRouteProduct = (id) => {
        if (id === 1) {
            navigate('/product/ultimate')
        } else if (id === 2) {
            navigate('/product/pos')
        } else if (id === 3) {
            navigate('/product/telesale')
        } else if (id === 4) {
            navigate('/product/center')
        } else if (id === 5) {
            navigate('/product/social')
        }
        window.scrollTo(0, 0)
        setOpen(false);

    }
    const clickRegister = () => {
        navigate('/register');
        window.scrollTo(0, 0)
        setOpen(false);
    }
    const clickStore = () => {
        window.open('https://store.ores.vn')
        window.scrollTo(0, 0)
        setOpen(false);
    }



    return <div className=" w-full relative " >
        <div className={classNames("xl:hidden w-full flex justify-between items-center",
        )} >
            <span onClick={() => { navigate('/'); window.scrollTo(0, 0) }} className=" cursor-pointer uppercase text-[36px] font-semibold">{t("ores")}</span>
            <div className="flex space-x-3">
                {sessionStore.users?.token ?
                    <Dropdown
                        overlayStyle={{ zIndex: 99999 }}
                        placement="bottomRight"
                        trigger={['click']}
                        overlay={<ProfileUser setActiveDropdonw={setActiveProfile} />}
                        open={isActiveProfile}
                        onOpenChange={(value) => setActiveProfile(value)}
                        arrow   >
                        <button
                            onClick={() => setActiveProfile(!isActiveProfile)}
                            autoFocus={isActiveProfile}
                            className="   flex space-x-1 font-mediumc items-center whitespace-nowrap">
                            <button className=" w-[32px] h-[30px] rounded-full bg-orange-400  self-center"> {sessionStore.users?.name!.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase()}</button>
                            <IconBase icon="arrowdown" size={"12px"} color={"currentColor"} />
                        </button>
                    </Dropdown> : <IconBase icon={"profile-outline"} color={Colors.white} size={"28px"} />}
                <button onClick={() => setOpen(!open)}> <IconBase icon={"more-outline"} color={Colors.white} size={"28px"} /></button>
            </div>
        </div>
        <div className={classNames(" ", { "w-screen h-screen absolute": open })} onClick={() => setOpen(false)}>
            <div onClick={(e) => e.stopPropagation()} className={classNames(' text-gray-500   bg-white p-0 flex flex-col  w-full shadow-md z-10 fixed right-0 max-w-[250px]  transition duration-[250ms] ',
                { "translate-x-[250px]": !open },
                { "translate-x-0": open },
            )}>
                {/* <div className="px-4  py-1.5 w-full flex justify-between border-b">
                <span onClick={() => { navigate('/'); window.scrollTo(0, 0) }} className=" cursor-pointer uppercase text-3xl font-semibold">{t("ores")}</span>
                <button onClick={() => setOpen(false)}><IconBase icon="close-outline" size={"24px"} color={"currentColor"} /></button>
            </div> */}
                <div onClick={() => setOpenProduct(!openProduct)} className={classNames(" border-b px-4  flex items-center", { "bg-green-50 text-green-400": openProduct })} >
                    <button className={classNames("w-full flex py-2  ", {})} >{t("product")}</button>
                    <IconBase icon="arrowdown" size={"20px"} color={"currentColor"} />
                </div>
                <Collapse isOpened={openProduct}>
                    <div className="w-full py-2">
                        {dataProduct.map((item => (<div
                            key={Math.random()}
                            onClick={() => { checkRouteProduct(item.id) }} className=" w-full flex py-2 hover:bg-gray-50 pl-8  items-start space-x-3">
                            <img src={item.icon} className="w-[20px] h-[20px]" />
                            <button className=""  >{item.title}</button>
                        </div>)))}
                    </div>

                </Collapse>
                <div onClick={() => setOpensolution(!openSolution)} className={classNames(" border-b px-4  flex items-center", { "bg-green-50 text-green-400": openSolution })} >
                    <button className={classNames("w-full flex py-2  ", {})} >{t("solution")}</button>
                    <IconBase icon="arrowdown" size={"20px"} color={"currentColor"} />
                </div>
                <Collapse isOpened={openSolution}>
                    <div className="w-full py-2">
                        {dataSolution.map((item => (
                            <div
                                key={Math.random()}
                                onClick={() => { checkRouteSolution(item.id) }} className="w-full flex py-2 hover:bg-gray-50 pl-8 items-start space-x-3" >
                                <img src={item.icon} className="w-[20px] h-[20px]" />
                                <button className=""  >{item.title}</button>
                            </div>
                        )
                        ))}
                    </div>
                </Collapse>
                <button className={classNames("border-b w-full flex py-2 px-4   hover:bg-gray-50", { "border-y": openSolution })} >{t("blog")}</button>
                <button onClick={() => { clickStore() }} className={classNames("border-b w-full flex py-2 px-4   hover:bg-gray-50 ", {})} >{t("store")}</button>
                <button className={classNames(" border-b w-full flex py-2 px-4  hover:bg-gray-50  ", {})} >{t("suport")}</button>
                <button className={classNames(" border-b w-full flex py-2 px-4  hover:bg-gray-50 ", {})} >{t("expense")}</button>
                <button onClick={() => { clickRegister() }} className={classNames(" border-b w-full flex py-2 px-4  hover:bg-gray-50 ", {})} > {t("register")} </button>
            </div>
        </div>
    </div>
}