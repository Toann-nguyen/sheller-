
import { useChatReportContext } from 'core-modules';
import Chart, {
    Aggregation,
    ArgumentAxis,
    CommonAxisSettings,
    Label,
    Legend,
    Series,
    Tooltip,
    ValueAxis
} from 'devextreme-react/chart';
import { observer } from "mobx-react";
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import './chart-chat.css';

let dataTemp = [
    {
        report_date: moment().add('day', -1).format("DD/MM/YYYY"),
        contact_care_total: 100,
        time_care_total: 200
    },
    {
        report_date: moment().format("DD/MM/YYYY"),
        contact_care_total: 50,
        time_care_total: 2300
    },
    {
        report_date: moment().add('day', -10).format("DD/MM/YYYY"),
        contact_care_total: 33,
        time_care_total: 5000
    },
    {
        report_date: moment().add('month', -1).format("DD/MM/YYYY"),
        contact_care_total: 90,
        time_care_total: 300
    },
    {
        report_date: moment().add('month', -2).format("DD/MM/YYYY"),
        contact_care_total: 20,
        time_care_total: 100
    },
    {
        report_date: moment().add('month', -3).format("DD/MM/YYYY"),
        contact_care_total: 90,
        time_care_total: 1000
    },
]

export const ChartChatReport = observer(() => {
    const { t, i18n, ready } = useTranslation("chat-report")
    const { data } = useChatReportContext()

    const customizeTooltip = (info) => {
        const argumentText = info.argumentText;
        let html = `<div class="custom-tooltip">
            <div class="tooltip-title">
                ${argumentText}
            </div>
            <div class="tooltip-content">
                ${t("contact_care")} : <span style="font-weight: bold">${info.points[0].valueText}</span>
            </div>
            <div class="tooltip-content">
            ${t("time_care")}: <span style="font-weight: bold">${info.points[1].valueText}</span>
            </div>
        </div>`
        return { html }
    }

    return <div className='w-full'>
        <div className='w-full px-5 py-3 flex justify-between items-center font-medium'>
            <span>{t("sl_contact_care")}</span>
            <span className='pr-4'>{t("sl_minutes")}</span>
        </div>
        <div className="w-full flex justify-center ">
            <Chart

                dataSource={data.getDataChatContactGroupByDatetime}
                id="chart"
                className='w-[90%] h-[430px]'

            >
                <Tooltip
                    enabled={true}
                    shared={true}
                    customizeTooltip={customizeTooltip}
                />
                <ArgumentAxis tickInterval={5}>
                    <Label format="decimal" />
                </ArgumentAxis>

                <CommonAxisSettings
                    discreteAxisDivisionMode="crossLabels"
                >
                    <Label format="decimal" />
                </CommonAxisSettings>
                <ValueAxis name="valueAxis1" position="left" />
                <ValueAxis name="valueAxis2" position="right" />
                <Series
                    type="bar"
                    color={"#C2DBFF"}
                    valueField="total_contacts"
                    argumentField="report_date"
                    axis="valueAxis1"
                    barWidth={60}
                >
                    <Aggregation
                        enabled={true}
                        method={"range"}
                    />
                </Series>

                <Series
                    color={"#ED6E33"}
                    type="line"
                    valueField="total_time"
                    argumentField="report_date"
                    axis="valueAxis2"
                >
                    <Aggregation
                        enabled={true}
                    // method={"range"}
                    />
                </Series>

                <Legend
                    visible={false}
                    verticalAlignment="bottom"
                    horizontalAlignment="center"
                />
            </Chart>
        </div>
    </div>

})