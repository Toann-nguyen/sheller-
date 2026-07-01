import { useDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import { ChartViewSaleDashboard } from "./chart-view-sale-dashboard";
import { LeadboardSaleDashboard } from "./leadboard-sale";

export const ViewSaleDashBoad = observer(() => {
    const { data } = useDashboardContext();
    return <div className="w-full flex flex-row gap-x-3">
        <ChartViewSaleDashboard />
        <div className="w-[375px] flex-none">
            <LeadboardSaleDashboard />
        </div>
    </div>
})
