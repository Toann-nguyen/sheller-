import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementRFIDProvider } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DashboardRFID } from "../containers/tag-rfid/list-tag-rfid/dashboard-rfid";
import { HeaderTagRFID } from "../containers/tag-rfid/list-tag-rfid/header-tag-rfid";
import { RFIDList } from "../containers/tag-rfid/list-tag-rfid/list-rfid";
export const TagRFID = observer(() => {
    return <ManagementRFIDProvider>
        <TagRFIDContainer />
    </ManagementRFIDProvider>
})
export const TagRFIDContainer = observer(() => {
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const [t] = useTranslation("tag-rfid", { keyPrefix: "list" });
    const dataTab = [
        {
            id: 0,
            name: t("all"),
        },
        {
            id: 1,
            name: t("unused"),
        },
        {
            id: 2,
            name: t("using"),
        },
        {
            id: 3,
            name: t("export_warehouse"),
        },

    ]

    const renderTab = (index) => {
        return <RFIDList type={index} />
    }
    return <div className="w-full h-full flex flex-col overflow-y-auto">
        <HeaderTagRFID />
        <DashboardRFID />
        <div className="w-full h-full flex flex-col min-h-0">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
                renderTabBar={({ onTabClick }) =>
                    <div className="flex flex-row items-start justify-between border-b">
                        <div className="flex flex-row">
                            {dataTab.map((item, index) =>
                                <button onClick={(e) => onTabClick(String(item.id), e)}
                                    className={classNames('flex flex-row items-center space-x-1 px-3 border-b ',
                                        { " border-blue-600": activeIndex === index },
                                        { " border-transparent": activeIndex !== index }
                                    )}>
                                    <span className={classNames('font-normal', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                                </button>
                            )}
                        </div>
                    </div>
                }
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-3 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                            </div>
                        }
                        key={String(item.id)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})