import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useRevenueReportContext } from "core-modules";
import Chart, {
    ArgumentAxis,
    Label,
    Legend,
    Series,
    Tooltip
} from 'devextreme-react/chart';
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const ChartRevenueByCustomerGroup = observer(() => {
    const { t, } = useTranslation("revenue-report");
    const { data } = useRevenueReportContext()
    const customizeTooltip = (info) => {
        const html = `
            <div class="custom-tooltip">
                <div class="tooltip-title">
                ${info.argumentText}
                </div>
                <div class="tooltip-content">
                   ${info.points[0].seriesName} : <span style="font-weight: bold">${currencyFormat(info.points[0].valueText)} ${CURRENCY_MONEY.VND}</span>
                </div>
                <div class="tooltip-content">
                ${info.points[1].seriesName}: <span style="font-weight: bold">${currencyFormat(info.points[0].valueText)} ${CURRENCY_MONEY.VND}</span>
                </div>
            </div>
        `;
        return { html };
    }
    return <div className="w-full">
        <Chart
            dataSource={data.dataRevenueChartGroupByDateTime}
            id="chart"
        >
            <Tooltip
                shared={true}
                enabled={true}
                customizeTooltip={customizeTooltip}
            />

            <ArgumentAxis tickInterval={5}>
                <Label format="decimal" />
            </ArgumentAxis>

            <Series
                type="bar"
                valueField="total_revenue"
                argumentField="customer_group_name"
                name={t("revenue") || ""}
                color={"#C2DBFF"}
                barWidth={60}
            />
            <Series
                type="line"
                valueField="gross_profit"
                argumentField="customer_group_name"
                name={t("cross_profits") || ""}
                color={"#ED6E33"}
            />

            <Legend
                visible={true}
                margin={{ top: 20 }}
                verticalAlignment="bottom"
                horizontalAlignment="center"
            />
        </Chart>
    </div>
})
