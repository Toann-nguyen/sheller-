import { DashboardSaleContextProvider, useDashboardSaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ContentDashboardSale } from "../containers/dashboard-sale/content-dashboard-sale/content-dashboard-sale";
import { OverviewDashboardSale } from "../containers/dashboard-sale/overview-dashboard";
import { RightDashboardSale } from "../containers/dashboard-sale/right-dashboard-sale/right-dashboard-sale";
import { SortDateDashboardSaleContainer } from "../containers/dashboard-sale/sort-date-dashboard-sale";

export const DashboardSaleScreen = () => {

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
            <SortDateDashboardSaleContainer />
            <div className="w-full h-full p-3 flex flex-col overflow-y-auto">
                <OverviewDashboardSale />
                <div className="w-full h-full flex flex-row gap-x-3 py-2">
                    <ContentDashboardSale />
                    <RightDashboardSale />
                </div>
            </div>
        </div>
    );
})