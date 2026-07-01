import { Spin, Tabs } from "antd"
import classNames from "classnames"
import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ListbestsellerLeadboardDashboard } from "./list-bestseller-leadboard"
import { ListLevelLeadboardDashboard } from "./list-level-contact-leadboard"
import { ListRankLeadboardDashboard } from "./list-rank-leadboard-dashboard"

export const LeadboardSaleDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const [indexTab, setActiveIndex] = useState(1);
    const { data } = useDashboardContext();
    const dataTab = [
        {
            key: 1,
            label: t("rating"),
            img: '/images/ranking.png',
            img_color: '/images/ranking-color.png'
        },
        {
            key: 2,
            label: t('level_contact'),
            img: '/images/levelup.png',
            img_color: '/images/levelup-color.png'

        },
        {
            key: 3,
            label: t('selling'),
            img: '/images/bestseller.png',
            img_color: '/images/bestseller-color.png'
        },
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ListRankLeadboardDashboard />
            case 2:
                return <ListLevelLeadboardDashboard />;
            case 3:
                return <ListbestsellerLeadboardDashboard />
            default:
                return null;
        }
    };

    return <div className="relative w-full flex h-[454px] border rounded ">
        <Tabs
            style={{ width: '100%' }}
            tabBarStyle={{ marginBottom: '0' }}
            activeKey={String(indexTab)}
            onChange={(value) => setActiveIndex(Number(value))}
            tabBarGutter={0}
            renderTabBar={() =>
                <div className="w-full flex flex-row justify-between items-center border-b text-gray-500">
                    {dataTab.map((item, index) =>
                        <button
                            key={index}
                            className={classNames("w-full h-full flex flex-col justify-center items-center border-b",
                                { " border-blue-600": item.key === indexTab },
                                { " border-transparent": item.key !== indexTab }
                            )}
                            onClick={(e) => {
                                setActiveIndex(item.key)
                                e.stopPropagation()
                            }}>
                            <div className={classNames("space-y-3 p-3 w-full h-full flex flex-col justify-center  items-center  font-medium text-llg",
                                { "text-blue-600": item.key === indexTab },
                                { "text-gray-500": item.key !== indexTab })}>
                                {item.key === indexTab ?
                                    <img src={item.img_color} className="w-[40px] h-[40px] flex-none" />
                                    :
                                    <img src={item.img} className="w-[40px] h-[40px] flex-none" />
                                }
                                <span className="w-full flex flex-col justify-center">  {item.label} </span>
                            </div>
                        </button>
                    )}
                </div>
            }
        >
            {dataTab.map((item, index) =>
                <Tabs.TabPane
                    key={String(item.key)}
                >
                    {renderTab(item.key)}
                </Tabs.TabPane>
            )}
        </Tabs >
        {data.loadingRanking &&
            <div className="absolute w-full h-full justify-center items-center flex">
                <Spin />
            </div>
        }
    </div>

})