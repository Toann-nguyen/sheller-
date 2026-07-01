import { Spin } from "antd"
import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { ChartWarehouseDashboard } from "./chart-warehouse-dashboard"
import { DensityImportWarehouseDashboard } from "./density-import-dashboard"

export const ContentWarehouseDashboard = observer(() => {
    const { data } = useDashboardContext()
    return <div className="w-full flex space-x-3 mb-10 ">
        <DensityImportWarehouseDashboard />
        <ChartWarehouseDashboard />
        {data.loadingWarehouse &&
            <div className="absolute w-full h-full justify-center items-center flex">
                <Spin />
            </div>
        }
    </div>
})