import { currencyFormat } from 'core-common';
import { useShippingOverViewContext } from 'core-modules';
import Chart, {
    ArgumentAxis,
    CommonSeriesSettings,
    Label,
    Legend,
    LoadingIndicator,
    Series,
    Tooltip,
    ValueAxis
} from 'devextreme-react/chart';
import { observer } from "mobx-react";
import { useTranslation } from 'react-i18next';

export const ChartBillAndFee = observer(() => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const { dataOverView } = useShippingOverViewContext()

    const customizeTooltip = (pointInfo) => {
        let html =
            `<div class="flex flex-col space-y-2 items-center justify-center"> 
            <div class="text-md">
                ${pointInfo?.point?.data?.created_at}
            </div>
            <div class="flex flex-col">
                <div class="text-lmd">
                    ${t("total_order")}: <span style="font-weight: bold ">${pointInfo?.point?.data?.total_tracking}</span>
                </div>
                <div class="text-lmd">
                    ${t("partner_fee")}: <span style="font-weight: bold ">${currencyFormat(pointInfo?.point?.data?.total_fee)} VND</span>
                </div>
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

    return <div className="flex justify-center px-4 pb-4 border-b">
        <div className="w-full">
            <Chart
                id="chart-fee"
                dataSource={dataOverView.dataChartFeeForSwithMode.map(el => {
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
                    name="FeeAxis"
                    position="left"
                    showZero={true}
                    valueType="numeric"
                    // tickInterval={}
                    grid={{ visible: false }}
                />
                <ValueAxis
                    name="OrderAxis"
                    position="right"
                    showZero={true}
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
                <LoadingIndicator
                    defaultShow={true}
                />
                <Series
                    type='bar'
                    valueField="total_tracking"
                    name={t("number_delivery")!}
                    color="#C2DBFF"
                    barWidth={31}
                    axis="OrderAxis"
                />
                <Series
                    type='line'
                    valueField="total_fee"
                    name={t("shipping_fee")!}
                    color="#ED6E33"
                    axis="FeeAxis"
                />
                <Legend
                    verticalAlignment="top"
                    horizontalAlignment="center"
                    itemTextPosition="right"
                />
                <Tooltip enabled={true} customizeTooltip={customizeTooltip} />
            </Chart>
        </div>
    </div>
})
