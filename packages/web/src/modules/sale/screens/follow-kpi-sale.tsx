import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementFollowKPISaleProvider } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FollowKPISaleHeader } from "../containers/follow-kpi-sale/follow-kpi-sale-header";
import { ListTabFollowKPIGroup } from "../containers/follow-kpi-sale/list-tab-follow-kpi-group";
import { ListTabFollowKPIPersonal } from "../containers/follow-kpi-sale/list-tab-follow-kpi-personal";

export const FollowKPISaleScreen = observer(() => {
    const [activeIndex, setActiveIndex] = useState(1);
    const [t] = useTranslation("kpi", { keyPrefix: "follow_kpi" });
    return <ManagementFollowKPISaleProvider>
        <div className="w-full h-full flex flex-col ">
            <FollowKPISaleHeader />
            <div className="flex flex-col min-h-0">
                <Tabs
                    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                    onChange={(index) => setActiveIndex(Number(index))}
                    tabBarGutter={0}
                    activeKey={String(activeIndex)}
                >
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 border-blue-600": activeIndex === 1 })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === 1 })}>{t("kpi_personal")}</span>
                            </div>
                        }
                        key="1">
                        <ListTabFollowKPIPersonal />
                    </Tabs.TabPane>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 border-blue-600": activeIndex === 2 })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === 2 })}>{t("kpi_team")}</span>
                            </div>
                        }
                        key="2">
                        <ListTabFollowKPIGroup />
                    </Tabs.TabPane>
                </Tabs>
            </div>
        </div>
    </ManagementFollowKPISaleProvider>
});