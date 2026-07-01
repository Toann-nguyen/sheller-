import { observer } from "mobx-react"
import { ChartContactDashBoard } from "./chart-contact-dashboard"
import { VendorDashboard } from "./vendor-dashboard"

export const ContactDashboard = observer(() => {
    
    return <div className="w-full flex flex-row gap-x-3">
        <ChartContactDashBoard />
        <VendorDashboard />
    </div>
})