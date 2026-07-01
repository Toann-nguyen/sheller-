import { ShippingOverViewContextProvider } from "core-modules";
import { observer } from "mobx-react";
import { ChartBillSuccess } from "../containers/shipping-overview/chart-bill-success/chart-bill-success";
import { ChartFeeShippingOverview } from "../containers/shipping-overview/chart-fee/chart-fee";
import { ControlSituationCOD } from "../containers/shipping-overview/control-situation-cod/control-situation";
import { HeaderShippingOverview } from "../containers/shipping-overview/header";
import { StatusDeliveryCard } from "../containers/shipping-overview/status-delivery-card/status-delivery-card";

export const ShippingOverviewScreen = observer(() => {
    return (
        <ShippingOverViewContextProvider>
            <RootShippingOVerview />
        </ShippingOverViewContextProvider>
    )
})

const RootShippingOVerview = observer(() => {
    return (
        <div className=" w-full h-full flex flex-col relative" >
            <div className="absolute top-0 left-0 w-full h-full overflow-y-auto">
                <HeaderShippingOverview />
                <StatusDeliveryCard />
                <ControlSituationCOD />
                <ChartFeeShippingOverview />
                <ChartBillSuccess />
            </div>
        </div >
    )
})
