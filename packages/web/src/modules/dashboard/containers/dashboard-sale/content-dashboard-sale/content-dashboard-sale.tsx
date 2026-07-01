import { observer } from "mobx-react";
import { MyTaskDashboard } from "./my-task/my-task-dashboard";
import { OrderRevenueTargetChart } from "./order-revenue-target-chart";
import { PotentialDashboardSale } from "./potential-dashboard-sale";

export const ContentDashboardSale = observer(() => {
    return <div className="w-full flex flex-col gap-y-3">
        <OrderRevenueTargetChart />
        <MyTaskDashboard />
        <PotentialDashboardSale />
    </div>
})