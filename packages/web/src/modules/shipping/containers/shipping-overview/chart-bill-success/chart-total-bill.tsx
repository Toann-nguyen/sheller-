import { useShippingOverViewContext } from 'core-modules';
import Chart, {
    ArgumentAxis,
    CommonSeriesSettings,
    Label,
    Legend,
    Series,
    Tooltip,
    ValueAxis
} from 'devextreme-react/chart';
import { observer } from "mobx-react";
import { useTranslation } from 'react-i18next';

export const ChartTotalBill = observer(() => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const { dataOverView } = useShippingOverViewContext()

    const customizeTooltip = (pointInfo) => {
        let html = `<div class="flex flex-col space-y-2 items-center justify-center"> 
            <div class="text-md">
                ${pointInfo?.point?.data?.created_at}
            </div>
            <div class="text-lmd">
            ${t("total_order")}: <span style="font-weight: bold ">${pointInfo?.point?.data?.total_tracking}</span>
            </div>
        </div>`
        return { html }
    }

    const convertDate = (time) => {
        if (time.length == 7 || time.length == 10) {
            return new Date(time)
        } else {
            return time
        }
    }

    return <div className="flex justify-center">
        <div className="w-full px-4">
            <Chart
                id="chart"
                dataSource={dataOverView.dataTotalBillForSwitchMode.map(el => {
                    return (
                        {
                            ...el,
                            created_at: convertDate(el.created_at)
                        }
                    )
                })}
                height={315}
            >
                <ValueAxis
                    title={{
                        alignment: "center",
                        font: {
                            color: "#174291",
                            family: "SF Pro Display",
                            size: "14px",
                        },
                        margin: 16,
                        text: t("total_bill"),
                    }}
                    name="TotalBillAxis"
                    position="left"
                    showZero={true}
                    grid={{ visible: true }}
                />
                <CommonSeriesSettings argumentField="created_at" />

                <ArgumentAxis
                    type='continuous'
                    aggregatedPointsPosition="crossTicks"
                >
                    <Label
                        format={"dd/MM"}
                        alignment="center"
                        rotationAngle={0}
                        displayMode='rotate'
                    />
                </ArgumentAxis>

                <Series
                    type='bar'
                    valueField="total_tracking"
                    color="#C2DBFF"
                    axis="TotalBillAxis"
                    barWidth={31}
                />
                <Legend
                    visible={false}
                />

                <Tooltip
                    enabled={true}
                    customizeTooltip={customizeTooltip}
                />
            </Chart>

        </div>
    </div>

})