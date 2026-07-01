import classNames from "classnames";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ICheckOrder, useStores } from "web-gateway-store";
interface IProps {
    active: boolean
    setActive: (value: boolean) => void
}

export const SideMenuMobieHeader = observer(({ active, setActive }: IProps) => {
    const [t,] = useTranslation("login");
    const [isActive, setIsActive] = useState(1);
    const navigate = useNavigate();
    const location = useLocation()
    const { uiStore, sessionStore } = useStores();
    const data = [
        {
            id: 1,
            title: t("setup"),
            icon: "settings-outline",
            color: Colors.black,
        },
        {
            id: 2,
            title: t("purchased_product"),
            icon: "product-outline",
            color: Colors.black,
        },
        {
            id: 3,
            title: t("fee_pay"),
            icon: "pricing-outline",
            color: Colors.black,
        },
        {
            id: 4,
            title: t("manager_domain"),
            icon: "website-outline",
            color: Colors.black,
        },
        // {
        //     id: 5,
        //     title: t("using_indication"),
        //     icon: "poslocation-outline",
        //     color: Colors.black,
        // },
    ]

    const onCheckRoute = (id) => {
        if (id === 1) {
            navigate("/pages/setup")
        }
        if (id === 2) {
            navigate("/pages/purchased")
        }
        if (id === 3) {
            navigate("/pages/fee")
        }
        if (id === 4) {
            navigate("/pages/domain")
        }

    }
    const checkLocation = () => {
        if (location.pathname == "/pages/setup") {
            setIsActive(1)
        }
        if (location.pathname == "/pages/purchased") {
            setIsActive(2)
        }
        if (location.pathname == "/pages/fee") {
            setIsActive(3)
        }
        if (location.pathname == "/pages/domain") {
            setIsActive(4)

        }
    }

    useEffect(() => {
        checkLocation()
    }, [active]);

    const onCheckDone = () => {
        if (sessionStore.check_order == ICheckOrder.ORDER_SUCCESS) {
            return 50
        }
        if (sessionStore.check_order == ICheckOrder.DOMAIN_SUCCESS) {
            return 100
        }
        // if (uiStore.check_order == ICheckOrder.DEVICE_SUCCESS) {
        //     return 100
        // }
        return 0

    }
    return <div className="  w-full relative   overflow-y-auto ">
        <div className={classNames(" ", { " w-screen h-screen ": active })} onClick={() => setActive(false)}>
            <div onClick={(e) => e.stopPropagation()} className={classNames(' md:hidden bg-white p-0 flex flex-col  w-full shadow-md z-10 fixed right-0 max-w-[250px]  transition duration-[250ms] ',
                { "translate-x-[250px]": !active },
                { "translate-x-0": active },
            )}>
                {/* <div className=" w-full p-7 flex justify-between items-center">
                    <span>{t("setup_business")}</span>
                    <IconBase icon="arrowright" color={Colors.white} size={"18px"} />
                </div> */}
                {/* <Progress
                    className='py-4 px-4'
                    percent={onCheckDone()}
                    size="small"
                    showInfo={false}
                    trailColor='gray'
                    strokeColor='#058C52' />
                <span className=" whitespace-nowrap  px-4">
                    {uiStore.check_order}
                    {"/2"} {t("done")}</span> */}
                <div className="  flex flex-col">
                    {data.map(item =>
                        <button
                            key={Math.random()}
                            onClick={() => { onCheckRoute(item.id); setActive(false) }}
                            className={classNames(" border-b p-3 text-start ",
                                { "bg-[#058C52] text-white": isActive === item.id }
                            )} >
                            <IconBase color={isActive !== item.id ? item.color : Colors.white} icon={item.icon} />
                            <span>  {item.title}</span>
                        </button>
                    )}
                    <button key={Math.random()}
                        onClick={() => { window.open("https://docs.ores.vn/") }}
                        className={classNames('border-b p-3 text-start  w-full hover:bg-[#058C52] hover:text-white',
                        )}>

                        <IconBase color={Colors.black} icon="poslocation-outline" />
                        <span> {t("using_indication")}</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
})