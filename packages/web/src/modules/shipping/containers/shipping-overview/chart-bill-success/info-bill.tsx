import { useShippingOverViewContext } from "core-modules";
import { PieChart } from "devextreme-react";
import { Label, Legend, Series } from "devextreme-react/chart";
import { observer } from "mobx-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { SelectShippingPartnerToShowChart } from "./select-shipping-partner-to-showChart";

type PieChartDeliverySucessRatio = {
    name: string
    area: number
}

export const InfoBill = observer(() => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const { dataOverView } = useShippingOverViewContext()

    const dataPieChartSoource = useMemo(() => {
        let pieChartSource: PieChartDeliverySucessRatio[] = [
            {
                name: t("package_is_processing"),
                area: (dataOverView.totalBillOfLading - dataOverView.totalBillOfLadingSuccess) / dataOverView.totalBillOfLading
            },
            {
                name: t("package_delivery_success"),
                area: dataOverView.totalBillOfLadingSuccess / dataOverView.totalBillOfLading
            }
        ]
        return pieChartSource
    }, [dataOverView.totalBillOfLading, dataOverView.totalBillOfLadingSuccess])

    return (
        <div className="w-1/4 px-4 flex flex-col  border-r">
            <SelectShippingPartnerToShowChart
                value={dataOverView.shippingPartnerSelect}
                onSelect={partner => dataOverView.shippingPartnerSelect = partner}
            />
            <div className="flex flex-col space-y-3 mt-3 pb-3 font-normal border-b border-gray-100 ">
                <div className="flex justify-between">
                    <span>{t("total_order")}: </span>
                    <span>{dataOverView.totalBillOfLading}</span>
                </div>
                <div className="flex justify-between">
                    <span>{t("delivery_success")}: </span>
                    <span>{dataOverView.totalBillOfLadingSuccess}</span>
                </div>
                <div className="flex justify-between">
                    <span>{t("ratio_delivery")}: </span>
                    <span>{dataOverView.deliverySucessRatio}%</span>
                </div>
            </div>

            <div className="flex flex-col mt-5 space-y-5 w-full">
                <span className="text-blue-600 text-center">{t("pie_delivery_sucess_raito")} </span>
                <PieChart
                    className="pie"
                    palette={"Soft Pastel"}
                    sizeGroup="piesGroup"
                    dataSource={dataPieChartSoource}
                >
                    <Series argumentField="name" valueField="area">
                        <Label visible={true}
                            position="inside"
                            format="percent"
                        />
                    </Series>
                    <Legend
                        verticalAlignment="bottom"
                        horizontalAlignment="center"
                        itemTextPosition="right"
                        rowCount={2}
                    />
                </PieChart>
            </div>
        </div>
    )

})