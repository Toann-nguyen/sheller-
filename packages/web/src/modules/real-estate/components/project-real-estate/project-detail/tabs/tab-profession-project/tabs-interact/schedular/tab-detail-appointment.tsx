import { Tabs } from "antd";
import classNames from "classnames";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DetaiLAppointment } from "./detail-appointment";

export const TabDetailAppointment = () => {
    const { t, i18n, ready } = useTranslation("real_estate", { keyPrefix: "modal_placing_appointment" });
    const [activeIndex, setActiveIndex] = useState<number>(1)

    const dataTab = [
        {
            id: 1,
            name: t("details"),
        },
        {
            id: 2,
            name: t("my_other_calendar"),
        },
    ]

    const renderTab = (id: number) => {
        switch (id) {
            case 1:
                return <DetaiLAppointment />
            case 2:
                return <div>abcd</div>
            default:
                return <div>1</div>
        }
    }

    return (
        <div className="w-full">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                tabBarGutter={0}
                renderTabBar={(props, DefaultTabBar) => (
                    <div
                        className='flex flex-row items-center border-b border-gray-100 w-full'>
                        <div className='flex flex-row w-full'>
                            {dataTab.map((item, index) =>
                                <button
                                    onClick={() => setActiveIndex(Number(item.id))}
                                    key={String(index)}
                                    className={classNames('flex flex-row items-center space-x-1 px-3 py-2 border-b ',
                                        { " border-blue-600": activeIndex === item.id },
                                        { " border-transparent": activeIndex !== item.id }
                                    )}>
                                    <span className={classNames('font-normal', { "text-blue-600": activeIndex == item.id })}>{item.name}</span>
                                </button>
                            )}
                        </div>
                    </div>
                )
                }
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        key={Number(item.id)}
                    >
                        {renderTab(activeIndex)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    )
}
