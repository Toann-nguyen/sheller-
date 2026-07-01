import classNames from "classnames";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
interface IProps {
    active: boolean
    setActive: (value: boolean) => void
}

export const SideMenuMobieHeader = ({ active, setActive }: IProps) => {
    const [t,] = useTranslation("systems");
    const [isActive, setIsActive] = useState(2);
    const navigate = useNavigate();
    const location = useLocation()
    const dataMenu = [
        { id: 1, title: t("home"), },
        { id: 2, title: t("app"), },
        { id: 3, title: t("camera"), },
        { id: 4, title: t("voip"), },
        { id: 5, title: t("data_label"), },
        { id: 6, title: t("manager_gfid"), },
        { id: 7, title: t("warning"), },
        { id: 8, title: t("setting"), },
        { id: 9, title: t("manager_use"), },
        { id: 10, title: t("status_system"), },
        { id: 11, title: t("api"), },
    ]

    const onCheckRoute = (id) => {
        // if (id === 1) {
        //   navigate("/system/app")
        // }
        if (id === 2) {
            navigate("/system/app")
        }
        if (id === 3) {
            navigate("/system/camera")
        }
        if (id === 4) {
            navigate("/system/microphone")
        }
        setIsActive(id)

    }
    const checkLocation = () => {
        // if (location.pathname == "/pages/setup") {
        //     setIsActive(1)
        // }
        // if (location.pathname == "/pages/purchased") {
        //     setIsActive(2)
        // }
        // if (location.pathname == "/pages/fee") {
        //     setIsActive(3)
        // }
        // if (location.pathname == "/pages/domain") {
        //     setIsActive(4)

        // }
    }

    useEffect(() => {
        checkLocation()
    }, [active]);

    return <div className=" w-full relative text-white">
        <div className={classNames(" ", { " w-full h-screen absolute": active })} onClick={() => setActive(false)}>
            <div
                onClick={(e) => e.stopPropagation()}
                className={classNames("md:hidden w-[300px] h-[600px] bg-[#142328] absolute top-0 right-0  transition duration-[500ms] ",
                    { "translate-x-[310px]": !active },
                    { "translate-x-0": active },
                )} >
                <div className=" pt-3 flex flex-col">
                    {dataMenu.map(item =>
                        <button
                            key={Math.random()}
                            onClick={() => { onCheckRoute(item.id); setActive(false) }}
                            className={classNames(" border-b p-3 text-start hover:bg-gray-400",
                                { "bg-gray-400": isActive === item.id }
                            )} >
                            {/* <IconBase color={item.color} icon={item.icon} /> */}
                            <span>  {item.title}</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    </div>
}