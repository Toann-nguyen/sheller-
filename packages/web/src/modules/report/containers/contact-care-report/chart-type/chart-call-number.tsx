import { useContactCareReportContext } from "core-modules";
import Chart, {
    ArgumentAxis,
    CommonAxisSettings,
    CommonSeriesSettings,
    Label,
    Legend,
    Series,
    Tooltip,
    ValueAxis
} from 'devextreme-react/chart';
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const ChartCallNumberReport = observer(() => {
    const { t, } = useTranslation("contact-care-report")
    const { data } = useContactCareReportContext();

    const customizeTooltip = (info) => {
        const argumentText = info.argumentText;
        console.log('argumentText', info)
        const html = `
            <div class="custom-tooltip">
                <div class="tooltip-content">
                <span style="font-weight: bold">${argumentText}</span>
                </div>
                <div class="tooltip-content">
                ${t("reply")}: <span style="font-weight: bold">${info.points[0].valueText}</span>
                </div>
                <div class="tooltip-content">
                ${t("no_reply")}: <span style="font-weight: bold">${info.points[1].valueText}</span>
                </div>
                <div class="tooltip-content">
                ${t("err")}: <span style="font-weight: bold">${info.points[2].valueText}</span>
                </div>
                <div class="tooltip-content">
                 ${t("real_minutes")}: <span style="font-weight: bold">${info.points[3].valueText}</span>
                </div>
            </div>
        `;

        return { html };
    }

    return <div className="w-full ">
        <div className="w-full items-center flex justify-center">
            <Chart
                dataSource={data.getDataGroupByDateTime}
                id="chart"
                className="w-[95%] h-[434px]"
            >
                <Tooltip
                    shared={true}
                    enabled={true}
                    customizeTooltip={customizeTooltip} />
                <ArgumentAxis tickInterval={5}>
                    <Label format="decimal" />
                </ArgumentAxis>

                <CommonAxisSettings>
                    <Label format="decimal" />
                </CommonAxisSettings>
                <ValueAxis name="valueAxis1" position="left" />
                <ValueAxis name="valueAxis2" position="right" />
                <CommonSeriesSettings argumentField="report_date" type="stackedbar" />
                <Series
                    valueField="answered_calls"
                    name={t("reply")!}
                    color="#AEDD96"
                    barWidth={60}
                    axis="valueAxis1"
                />
                <Series
                    valueField="unanswered_calls"
                    name={t("no_reply")!}
                    color="#C1B5E3"
                    barWidth={60}
                    axis="valueAxis1"
                />
                <Series
                    valueField="error_calls"
                    name={t("err")!}
                    color="#FABDA5"
                    barWidth={60}
                    axis="valueAxis1"
                />
                <Series
                    type="line"
                    valueField="total_duration_minutes"
                    name={t("real_minutes")!}
                    color="#03582F"
                    axis="valueAxis2"
                />
                <Legend
                    visible={true}
                    verticalAlignment="bottom"
                    horizontalAlignment="center"
                />
            </Chart>
        </div>
    </div>
})