import { Dropdown } from "antd";
import { useShippingOverViewContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ChartDeliverySuccess } from "./chart-delivery-success";
import { ChartTotalBill } from "./chart-total-bill";
import { InfoBill } from "./info-bill";

export const ChartBillSuccess = observer(() => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const { dataOverView } = useShippingOverViewContext()
    const dataSort = [
        {
            key: "day",
            label: t("by_day")
        },
        {
            key: "month",
            label: t("by_month")
        },
        {
            key: "year",
            label: t("by_year")
        },
    ]

    const handleClick = (e) => {
        dataOverView.chartTotalViewType = e.key
    }

    return <div className="w-full">
        <div className="flex justify-between px-4 py-3">
            <span className="font-medium">{t("total_order_success")} </span>
            <div className="flex space-x-2">
                <span> {t("show")}: </span>
                <Dropdown
                    trigger={['click']}
                    menu={{
                        items: dataSort as any,
                        onClick: (e) => handleClick(e)
                    }} >
                    <button className='space-x-1 flex flex-row items-center'>
                        <span className="text-lmd font-medium">{dataSort?.find(x => x.key == dataOverView.chartTotalViewType)?.label}</span>
                        <IconBase icon="arrowdown" size={"16px"} />
                    </button>
                </Dropdown>
            </div>
        </div>
        <div className="flex flex-row pb-4">
            <InfoBill />
            <div className="w-[75%] space-y-2">
                {/* <NoDataInChart /> */}
                <ChartDeliverySuccess />
                <ChartTotalBill />
            </div>
        </div>
    </div>
})