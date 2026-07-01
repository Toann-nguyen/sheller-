import { Tabs } from "antd"
import classNames from "classnames"
import { LIST_CARE_TYPE, ManagementMeetupProvider } from "core-modules"
import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ListMeetup } from "./list-meetup/list-meetup"

export const ListMeetupSale = observer(() => {
    const [t2,] = useTranslation("dashboard", { keyPrefix: "dashboard_sale" });
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });
    const [activeIndex, setActiveIndex] = useState<LIST_CARE_TYPE>(LIST_CARE_TYPE.TYPE_UPCOMING)
    const dataTab = [
        {
            id: LIST_CARE_TYPE.TYPE_UPCOMING,
            name: t('upcoming'),
        },
        {
            id: LIST_CARE_TYPE.TYPE_PASSED,
            name: t("passed"),
        },
        {
            id: LIST_CARE_TYPE.ALL,
            name: t("all"),
        },
    ]

    const renderTab = (key: LIST_CARE_TYPE) => {
        return <ListMeetup type={key} activeIndex={activeIndex} />
    }
    return (
        <ManagementMeetupProvider>
            <div className="border rounded-sm">
                <div className="h-11 items-center justify-between w-full flex flex-row px-3 border-b font-medium text-llg">
                    <span>{t2("title_meetup")}</span>
                    <span onClick={() => window.open("/sale/meetup", "_blank")}
                        className="text-blue-400 cursor-pointer text-lmd font-medium">{t2("view_detail")}</span>
                </div>
                <div className="w-full h-[700px] overflow-y-auto my-2 min-h-0">
                    <Tabs
                        hideAdd
                        tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                        onChange={(index) => setActiveIndex(Number(index))}
                        tabBarGutter={0}
                    >
                        {dataTab.map((item, index) =>
                            <Tabs.TabPane
                                tab={
                                    <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === item.id })}>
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
        </ManagementMeetupProvider>
    )
})