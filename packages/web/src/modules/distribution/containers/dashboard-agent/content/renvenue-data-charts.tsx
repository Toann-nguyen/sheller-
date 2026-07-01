
import { currencyFormat } from "core-common"
import { useDashboardSaleContext } from "core-modules"
import { Chart } from "devextreme-react"
import { Legend } from "devextreme-react/cjs/bar-gauge"
import { ArgumentAxis, CommonAxisSettings, Label, Series, Tooltip, ValueAxis } from "devextreme-react/cjs/chart"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"


export const RevenueDataCharts = () => {
  const [t,] = useTranslation("dashboard", { keyPrefix: "dashboard_agent" })
  const { data } = useDashboardSaleContext();

  function customizeTooltip(arg) {
      return {
          text: `${moment((arg.argumentText)).format("DD/MM/YYYY")}\n${(currencyFormat(Math.round(Number(arg.valueText))))}`,
      };
  }

  return <div className="w-full border p-3 rounded">
      <div className="flex w-full h-[52px] justify-between items-center">
          <div className="flex flex-row items-center space-x-2 font-medium ">
              <span className="text-llg">{t("chart_title")}</span>
          </div>
      </div>
      <Chart
          dataSource={data.revenues.map(x => {
              return {
                  date: new Date(moment(x.date).format("YYYY-MM-DD")),
                  order_count: Number(x.order_count),
                  revenue: Number(x.revenue),
                  goal: Number(x.goal)
              }
          })}
          id="chart"
          // size={{ height: 231 }}
          className='w-full'
      >
          <CommonAxisSettings
              discreteAxisDivisionMode="crossLabels"
          />


          <ArgumentAxis>
              <Label overlappingBehavior="stagger" />
          </ArgumentAxis>

          <Tooltip
              enabled={true}
              customizeTooltip={customizeTooltip}
              paddingLeftRight={4}
              paddingTopBottom={4}
              font={{ size: 12 }}
          />
          <ValueAxis name="percentage" position="left" />
          <ValueAxis
              name="frequency"
              position="right"
          />

          <ArgumentAxis
              type='continuous'
              label={
                  {
                      format: "dd/MM"
                  }
              }
          />

          <Series
              name={t("total_quantities_order")!}
              type="bar"
              color={Colors.blue[200]}
              valueField="order_count"
              argumentField="date"
              barWidth={40}
          />
          <Series
              name={t("total_revenue")!}
              valueField="revenue"
              argumentField="date"
              axis="frequency"
              type="line"
              color={Colors.orange[400]}
          />
          <Series
              name={t("total_target")!}
              valueField="goal"
              argumentField="date"
              axis="frequency"
              type="line"
              color={Colors.purple[500]}
          />
          <Legend verticalAlignment="top" horizontalAlignment="center" />
      </Chart>

  </div>
}
