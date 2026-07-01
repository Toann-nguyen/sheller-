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
import { useTranslation } from "react-i18next";

export const ChartDeliverySuccess = observer(() => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const { dataOverView } = useShippingOverViewContext()

    const customizeTooltip = (pointInfo) => {
        let html = `<div class="flex flex-col space-y-2 items-center justify-center"> 
            <div class="text-md">
                ${pointInfo?.point?.data?.created_at}
            </div>
            <div class="text-lmd">
            ${t("delivery_success")}: <span style="font-weight: bold ">${pointInfo?.point?.data?.total_tracking_success}</span>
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
                dataSource={dataOverView.dataDeliverSuccessForSwitchMode.map(el => {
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
                        text: t("delivery_success"),
                    }}
                    name="BillQuantityShipSuccess"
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
                    name={t("delivery_success") || ""}
                    type='line'
                    valueField="total_tracking_success"
                    color="#ED6E33"
                    axis="BillQuantityShipSuccess"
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