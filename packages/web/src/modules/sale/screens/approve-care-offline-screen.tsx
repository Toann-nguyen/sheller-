
import { Tabs } from "antd";
import classNames from "classnames";
import { ApproveCareOfflineStatus } from "core-model";
import { ManagementCareOfflineProvider } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HeaderCareOffline } from "../containers/care-offline/header";
import { ListCareOffline } from "../containers/care-offline/list";

export const ApproveCareOfflineScreen = observer(() => {
    return <ManagementCareOfflineProvider>
        <ListData />
    </ManagementCareOfflineProvider>
})

export const ListData = observer(() => {
    const [t] = useTranslation('approve-care-offline');
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const dataTab = [
        {
            id: ApproveCareOfflineStatus.ALL,
            name: t("all"),
        },
        {
            id: ApproveCareOfflineStatus.NEW,
            name: t("not_verified"),
        },
        {
            id: ApproveCareOfflineStatus.DONE,
            name: t("verified"),
        }

    ]
    const renderTab = (type) => {
        return <ListCareOffline type={type} />
    }

    return <div className="w-full h-full flex flex-col">
        <HeaderCareOffline />
        <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}>
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === index })}>{item.name}</span>
                            </div>
                        }
                        key={String(index)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})
