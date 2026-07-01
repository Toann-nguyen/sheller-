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

export const LeadCountReportChart = observer(() => {
    const { t, } = useTranslation("contact-care-report")
    const { data } = useContactCareReportContext();

    const customizeTooltip = (info) => {
        const argumentText = info.argumentText;

        const html = `
            <div class="custom-tooltip">
                <div class="tooltip-title">
                ${argumentText}
                </div>
                <div class="tooltip-content">
                ${t("contact_number")}: <span style="font-weight: bold">${info.points[0].valueText}</span>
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

                <CommonAxisSettings
                    discreteAxisDivisionMode="crossLabels"
                >
                    <Label format="decimal" />
                </CommonAxisSettings>
                <ValueAxis name="valueAxis1" position="left" />
                <CommonSeriesSettings argumentField="report_date" type="bar" />
                <Series
                    valueField="total_lead_count"
                    name={t("contact_number")!}
                    color="#C2DBFF"
                    barWidth={60}
                    axis="valueAxis1"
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