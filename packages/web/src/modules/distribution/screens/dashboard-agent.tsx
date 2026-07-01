import { DashboardSaleContextProvider, useDashboardSaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { AgentList } from "../containers/dashboard-agent/content/agent-list";
import { BestSellerProduct } from "../containers/dashboard-agent/content/best-seller-product";
import { DistributionDensityCharts } from "../containers/dashboard-agent/content/distribution-density-charts";
import { RevenueDataCharts } from "../containers/dashboard-agent/content/renvenue-data-charts";
import { OverviewDashboardAgent } from "../containers/dashboard-agent/overview-dashboard";
import { SortDateDashboardAgentContainer } from "../containers/dashboard-agent/sort-date-dashboard-agent";


export const DashboardAgentScreen = () => {

    return (
        <DashboardSaleContextProvider>
            <ListData />
        </DashboardSaleContextProvider>
    );
}


export const ListData = observer(() => {
    const { data } = useDashboardSaleContext();
    const [t, i18n, ready] = useTranslation("dashboard");
    useEffect(() => {
        if (data.loading && ready)
            showLoading(t("loading")!);
        else {
            hideLoading();
        }
    }, [ready, data.loading])
    
    return (
        <div className="w-full h-full p-0 flex flex-col">
            <SortDateDashboardAgentContainer />
            <div className="w-full h-full p-3 flex flex-col overflow-y-auto">
                <OverviewDashboardAgent />
                <div className="w-full h-full flex flex-col gap-x-3 py-2 space-y-[47px]">
                    <RevenueDataCharts />
                    <DistributionDensityCharts />
                    <AgentList />
                    <BestSellerProduct />
                </div>
            </div>
        </div>
    );
})