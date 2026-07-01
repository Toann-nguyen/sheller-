import { Spin } from "antd"
import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { ChartContactImportDashBoard } from "./chart-contact-import-dashboard"
import { ChartPieSourceDashboard } from "./chart-source-dashboard"

export const ChartContactDashBoard = observer(() => {
    const { data } = useDashboardContext()
    return <div className="w-full min-w-0 h-[326px] flex relative rounded-md border">
        <ChartContactImportDashBoard />
        <ChartPieSourceDashboard />
        {data.loadingContact &&
            <div className="absolute w-full h-full justify-center items-center flex">
                <Spin />
            </div>
        }
    </div>
})