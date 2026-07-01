
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ChartbarDensityImportDashboard } from "./chart-bar-density-import-dashboard";
import { ChartPieDensityImportDashboard } from './chart-pie-density-import-dashboard';

export const DensityImportWarehouseDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")

    return <div className="p-3 w-[61%] min-h-[410px] border rounded-md ">
        <div className='font-medium text-llg pb-3 flex items-center space-x-1'>
            <span> {t("density_import")}</span>
        </div>
        <div className='w-full flex flex-row'>
            <ChartbarDensityImportDashboard />
            <ChartPieDensityImportDashboard />
        </div>
    </div>
})



