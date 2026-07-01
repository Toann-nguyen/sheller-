import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementReportKPISaleProvider, ReportKPISaleContextProvider } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListKPIGroup } from "../containers/report-kpi-sale/list-kpi-group";
import { ListKPIPersonal } from "../containers/report-kpi-sale/list-kpi-personal";
import { ReportKPISaleHeader } from "../containers/report-kpi-sale/report-kpi-sale-header";

export const ReportKPISaleScreen = observer(() => {
    const [activeIndex, setActiveIndex] = useState(1);
    const [t] = useTranslation("report-kpi-sale");
    return <ManagementReportKPISaleProvider>
        <div className="w-full h-full flex flex-col ">
            <ReportKPISaleHeader />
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
                        <ReportKPISaleContextProvider type="personal">
                            <ListKPIPersonal />
                        </ReportKPISaleContextProvider>
                    </Tabs.TabPane>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 border-blue-600": activeIndex === 2 })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === 2 })}>{t("kpi_team")}</span>
                            </div>
                        }
                        key="2">
                        <ReportKPISaleContextProvider type="group">
                            <ListKPIGroup />
                        </ReportKPISaleContextProvider>
                    </Tabs.TabPane>
                </Tabs>
            </div>
        </div>
    </ManagementReportKPISaleProvider>
});