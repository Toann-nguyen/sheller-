

import { Tabs } from "antd";
import TabPane from "antd/es/tabs/TabPane";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ContentTabPart2 } from "src/modules/home/containers/home-public/content-home-public/list-part-content/content-tab-part2";

export const SolutionTabProductSocialHubContainer = () => {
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


    return <div className="w-full flex justify-center items-center">
        <div className="lg:px-0 md:px-[70px] md:py-10 max-md:py-5 max-md:px-3 lg:w-[1200px] w-full max-sm:w-[343px] flex flex-col lg:py-20  ">
            <div className="flex flex-col justify-center items-center">
                <span className="md:text-3xl font-medium lg:text-[32px] max-md:text-xl">{t("header")}</span>
                <span className="pt-5 md:pb-10 max-md:text-md max-md:pt-2 max-md:pb-0 text-gray-500 text-lxl">{t("desc")}?</span>
            </div>

            <Tabs activeKey={selectedTab} onChange={handleTabChange} className="custom-tabs">
                <TabPane tab={t("button1")!} key="1" >
                    <ContentTabPart2 selectedTab={selectedTab} data={data[0]} route="/solution/business" title={t("tab1_header")} />
                </TabPane>
                <TabPane tab={t("button2")!} key="2">
                    <ContentTabPart2 selectedTab={selectedTab} data={data[1]} route="/solution/distribution" title={t("tab2_header")} />
                </TabPane>
                <TabPane tab={t("button3")!} key="3">
                    <ContentTabPart2 selectedTab={selectedTab} data={data[2]} route="/solution/digital" title={t("tab3_header")} />
                </TabPane>
                <TabPane tab={t("button4")!} key="4">
                    <ContentTabPart2 selectedTab={selectedTab} data={data[3]} route="/solution/health" title={t("tab4_header")} />
                </TabPane>
                <TabPane tab={t("button5")!} key="5">
                    <ContentTabPart2 selectedTab={selectedTab} data={data[4]} route="/solution/edu" title={t("tab5_header")} />
                </TabPane>
            </Tabs>
        </div>
    </div>
}