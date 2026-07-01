import { Tabs } from "antd"
import classNames from "classnames"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { useLocation, useNavigate } from "react-router-dom"

export const MenuInTabsSolution = () => {
    const [t,] = useTranslation("home-public", { keyPrefix: "header" })
    const [indexTab, setActiveIndex] = useState<number>(3);
    const navigate = useNavigate()
    const location = useLocation();
    const dataTabWeb = [
        {
            id: 0,
            name: t("distribution_network"),
        },
        {
            id: 1,
            name: t("health_facilities"),
        },
        {
            id: 2,
            name: t("education_overview"),
        },
        {
            id: 3,
            name: t("digital_conversion"),
        },
    ]
    const checkRoute = (id) => {
        if (id === 0) {
            navigate("/solution/distribution");
        } else if (id === 1) {
            navigate("/solution/health");
        } else if (id === 2) {
            navigate("/solution/edu");
        } else if (id === 3) {
            navigate("/solution/digital");
        }
    };

    const checkLocation = () => {
        if (location.pathname == '/solution/distribution') {
            setActiveIndex(0)
        } else if (location.pathname == '/solution/health') {
            setActiveIndex(1)
        } else if (location.pathname == '/solution/edu') {
            setActiveIndex(2)
        } else if (location.pathname == '/solution/digital') {
            setActiveIndex(3)
        }
    }

    useEffect(() => {
        checkLocation()
    }, [indexTab])

    return <div className="max-md:hidden bg-[#058C52] w-full flex  lg:justify-center lg:h-[56px] border-t shadow-lg">
        <div className="lg:w-[1200px] md:px-[70px]">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0' }}
                activeKey={String(indexTab)}
                onChange={(value) => setActiveIndex(Number(value))}
                tabBarGutter={0}
                renderTabBar={() =>
                    <div className="flex flex-row py-1 text-white">
                        <div className="w-full flex flex-row  space-x-6 ">
                            {dataTabWeb.map((item, index) =>
                                <button
                                    key={index}
                                    className={classNames(" px-5 flex space-x-2", { "border-b-2 border-white": item.id === indexTab })}
                                    onClick={(e) => {
                                        checkRoute(item.id)
                                        setActiveIndex(item.id)
                                        e.stopPropagation()
                                    }}>
                                    <span className={classNames("font-medium md:text-lmd lg:text-llg pb-3 mt-1", { "text-white": item.id === indexTab })} >
                                        {item.name}
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>
                }
            >
                {dataTabWeb.map((item, index) =>
                    <Tabs.TabPane
                        key={String(item.id)}
                    >

                    </Tabs.TabPane>
                )}
            </Tabs >
        </div>

    </div>
}