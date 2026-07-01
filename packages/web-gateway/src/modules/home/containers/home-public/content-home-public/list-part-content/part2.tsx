import { mdiBallotRecountOutline, mdiHospital, mdiOfficeBuilding, mdiSchool, mdiTransitConnectionVariant } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Tabs } from "antd";
import TabPane from "antd/es/tabs/TabPane";
import classNames from "classnames";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from 'web-assets';
import { ContentTabPart2 } from "./content-tab-part2";
import './tabs-demo.css';

export const SolutionOresForYou = () => {
    const { t, i18n, ready } = useTranslation("home-public", { keyPrefix: "part2" });
    const [selectedTab, setSelectedTab] = useState("1");

    const data = [
        {
            id: 1,
            image: '/images/image_part2.png',
            checkDone: [
                {
                    label: "tab1_desc1"
                },
                {
                    label: "tab1_desc2"
                },
                {
                    label: "tab1_desc3"
                },
                {
                    label: "tab1_desc4"
                }
            ]

        },
        {
            id: 2,
            image: '/images/H1.png',
            checkDone: [
                {
                    label: "tab2_desc1"
                },
                {
                    label: "tab2_desc2"
                },
                {
                    label: "tab2_desc3"
                },
                {
                    label: "tab2_desc4"
                }
            ]

        },
        {
            id: 3,
            image: '/images/P1.png',
            checkDone: [
                {
                    label: "tab3_desc1"
                },
                {
                    label: "tab3_desc2"
                },
                {
                    label: "tab3_desc3"
                },
                {
                    label: "tab3_desc4"
                }
            ]

        },
        {
            id: 4,
            image: '/images/Y1.png',
            checkDone: [
                {
                    label: "tab4_desc1"
                },
                {
                    label: "tab4_desc2"
                },
                {
                    label: "tab4_desc3"
                },
                {
                    label: "tab4_desc4"
                }
            ]

        },
        {
            id: 5,
            image: '/images/G1.png',
            checkDone: [
                {
                    label: "tab5_desc1"
                },
                {
                    label: "tab5_desc2"
                },
                {
                    label: "tab5_desc3"
                },
                {
                    label: "tab5_desc4"
                }
            ]

        },


    ]
    const handleTabChange = (key) => {
        setSelectedTab(key);
    };


    return <div className="w-full flex justify-center px-4 pb-4 md:pb-[60px]">
        <div className="max-w-[1200px] w-full flex flex-col">
            <div className="flex flex-col justify-center items-center">
                <span className="md:text-3xl font-medium lg:text-[32px] text-xl">{t("header")}</span>
                <span className="pt-5 md:pb-10 max-md:text-md max-md:pt-2 max-md:pb-0 text-gray-500 text-lxl">{t("desc")}?</span>
            </div>
            <Tabs activeKey={selectedTab} onChange={handleTabChange} className="custom-tabs">
                <TabPane tab={
                    <div className="flex flex-row items-center space-x-1 hover:text-green-400 ">
                        <button className={classNames("h-10 w-10 flex justify-center items-center rounded-full ", { "bg-green-50": selectedTab !== "1" }, { "bg-green-200": selectedTab == "1" })}>
                            {/* <IconBase icon="channel-outline" color={"currentColor"} /> */}
                            <Icon path={mdiOfficeBuilding} size={"20px"} color={selectedTab == "1" ? Colors.white : Colors.green[200]} />
                        </button>
                        <span>{t("button1")!} </span>
                    </div>
                } key="1" >
                    <ContentTabPart2 selectedTab={selectedTab} data={data[0]} route="/solution/business" title={t("tab1_header")} />
                </TabPane>
                <TabPane tab={
                    <div className="flex flex-row items-center space-x-1 hover:text-green-400 ">
                        <button className={classNames("h-10 w-10 flex justify-center items-center rounded-full ", { "bg-green-50": selectedTab !== "2" }, { "bg-green-200": selectedTab == "2" })}>
                            <Icon path={mdiTransitConnectionVariant} size={"20px"} color={selectedTab == "2" ? Colors.white : Colors.green[200]} />
                        </button>
                        <span>{t("button2")!} </span>
                    </div>
                } key="2" >
                    <ContentTabPart2 selectedTab={selectedTab} data={data[1]} route="/solution/distribution" title={t("tab2_header")} />
                </TabPane>
                <TabPane tab={
                    <div className="flex flex-row items-center space-x-1 hover:text-green-400 ">
                        <button className={classNames("h-10 w-10 flex justify-center items-center rounded-full ", { "bg-green-50": selectedTab !== "3" }, { "bg-green-200": selectedTab == "3" })}>
                            <Icon path={mdiBallotRecountOutline} size={"20px"} color={selectedTab == "3" ? Colors.white : Colors.green[200]} />
                        </button>
                        <span>{t("button3")!} </span>
                    </div>
                } key="3" >
                    <ContentTabPart2 selectedTab={selectedTab} data={data[2]} route="/solution/digital" title={t("tab3_header")} />
                </TabPane>
                <TabPane tab={
                    <div className="flex flex-row items-center space-x-1 hover:text-green-400 ">
                        <button className={classNames("h-10 w-10 flex justify-center items-center rounded-full ", { "bg-green-50": selectedTab !== "4" }, { "bg-green-200": selectedTab == "4" })}>
                            <Icon path={mdiHospital} size={"20px"} color={selectedTab == "4" ? Colors.white : Colors.green[200]} />
                        </button>
                        <span>{t("button4")!} </span>
                    </div>
                } key="4" >
                    <ContentTabPart2 selectedTab={selectedTab} data={data[3]} route="/solution/health" title={t("tab4_header")} />
                </TabPane>
                <TabPane tab={
                    <div className="flex flex-row items-center space-x-1 hover:text-green-400 ">
                        <button className={classNames("h-10 w-10 flex justify-center items-center rounded-full ", { "bg-green-50": selectedTab !== "5" }, { "bg-green-200": selectedTab == "5" })}>
                            <Icon path={mdiSchool} size={"20px"} color={selectedTab == "5" ? Colors.white : Colors.green[200]} />
                        </button>
                        <span>{t("button5")!} </span>
                    </div>
                } key="5" >
                    <ContentTabPart2 selectedTab={selectedTab} data={data[4]} route="/solution/edu" title={t("tab5_header")} />
                </TabPane>
            </Tabs >
        </div >
    </div >
}