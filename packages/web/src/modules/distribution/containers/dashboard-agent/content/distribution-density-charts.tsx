import { useTranslation } from "react-i18next"
import { BarChartDensity } from "./bar-chart-density"
import { PieChartDensity } from "./pie-chart-density"

export const DistributionDensityCharts = () => {
  const [t,] = useTranslation("dashboard", {keyPrefix: "dashboard_agent"})
  return (
    <div className="flex flex-col border p-3 rounded">
      <div className="flex w-full h-[52px] justify-between items-center">
        <div className="flex flex-row items-center space-x-2 font-medium ">
          <span className="text-llg">{t("distribution_ratio")}</span>
        </div>
      </div>
      <div className="flex flex-row">
        <BarChartDensity />
        <PieChartDensity />
      </div>
    </div>
  )
}
