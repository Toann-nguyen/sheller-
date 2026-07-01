
import { Tabs } from "antd";
import classNames from "classnames";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const MenuInTabsProduct = () => {
    const [indexTab, setActiveIndex] = useState<number>(3);
    const navigate = useNavigate();
    const location = useLocation();

    const dataTabWeb = [
        {
            id: 0,
            name: "Ultimate",
            icon: "saler-outline",
        },
        {
            id: 1,
            name: "POS",
            icon: "saler-outline",
        },
        {
            id: 2,
            name: "Telesale",
            icon: "storehouse-outline",
        },
        {
            id: 3,
            name: "Center",
            icon: "saler-outline",
        },
         {
            id: 4,
            name: "Social Hub",
            icon: "saler-outline",
        },
        
    ];

    const checkRoute = (id) => {
        if (id === 0) {
            navigate("/product/ultimate");
        } else if (id === 1) {
            navigate("/product/pos");
        } else if (id === 2) {
            navigate("/product/telesale");
        } else if (id === 3) {
            navigate("/product/center");
        } else if (id === 4) {
            navigate("/product/social");
        }
        
    };
    const checkLocation = () => {
        if (location.pathname == '/product/ultimate') {
            setActiveIndex(0)
        } else if (location.pathname == '/product/pos') {
            setActiveIndex(1)
        } else if (location.pathname == '/product/telesale') {
            setActiveIndex(2)
        } else if (location.pathname == '/product/center') {
            setActiveIndex(3)
        } else if (location.pathname == '/product/social') {
            setActiveIndex(4)
        }
    }

    useEffect(() => {
        checkLocation()
    }, [indexTab])


    return (
        <div className="max-md:hidden bg-[#058C52] w-full flex  lg:justify-center lg:h-[56px] border-t shadow-lg">
            <div className="lg:w-[1200px] md:px-[70px]">
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: "0" }}
                    activeKey={String(indexTab)}
                    onChange={(value) => setActiveIndex(Number(value))}
                    tabBarGutter={0}
                    renderTabBar={() => (
                        <div className="flex flex-row py-1 text-white">
                            <div className="w-full flex flex-row  space-x-6 ">
                                {dataTabWeb.map((item, index) => (
                                    <button
                                        key={index}
                                        className={classNames(" px-5 flex space-x-2 transition  transform duration-[1000ms]", {
                                            "border-b-2 border-white ": item.id === indexTab,
                                        })}
                                        onClick={(e) => {
                                            console.log("id", item.id);
                                            checkLocation();
                                            checkRoute(item.id);
                                            setActiveIndex(item.id);
                                            e.stopPropagation();
                                        }}
                                    >
                                        <span
                                            className={classNames(
                                                "font-medium md:text-lmd lg:text-llg pb-3 mt-1",
                                                { "text-white": item.id === indexTab }
                                            )}
                                        >
                                            {item.name}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                >
                    {dataTabWeb.map((item, index) => (
                        <Tabs.TabPane key={String(item.id)}>
                        </Tabs.TabPane>
                    ))}
                </Tabs>
            </div>
        </div>
    );
};
