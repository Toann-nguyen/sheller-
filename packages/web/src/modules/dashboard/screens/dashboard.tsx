import { DashboardContextProvider, useDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ContactDashboard } from "../containers/dashboard/contact-dashboard/contact-dashboard";
import { ContentRatingDashBoard } from "../containers/dashboard/rating-dashboard/rating-dashboard";
import { ViewSaleDashBoad } from "../containers/dashboard/sale-dashboard/view-sale-dashboard";
import { SortDateDashBoardContainer } from "../containers/dashboard/sort-date-dashboard";
import { ContentWarehouseDashboard } from "../containers/dashboard/warehouse-dashboard/warehouse-dashboard";

export const DashboardScreen = () => {
    const [t,] = useTranslation("dashboard");

    return (
        <DashboardContextProvider>
            <ListData />
        </DashboardContextProvider>
    );
}

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation("dashboard");
    const { data } = useDashboardContext();
    // useEffect(() => {
    //     if (data.loading && ready)
    //         showLoading(t("loading")!);
    //     else {
    //         hideLoading();
    //     }
    // }, [ready, data.loading])

    return (
        <div className="w-full h-full p-0 flex flex-col">
            <SortDateDashBoardContainer />
            <div className="w-full h-full p-3 gap-y-3 flex flex-col overflow-y-auto">
                <ViewSaleDashBoad />
                <ContactDashboard />
                <ContentRatingDashBoard />
                <ContentWarehouseDashboard />
            </div>
        </div>
    );
})