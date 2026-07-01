import { Dropdown } from "antd";
import { useShippingOverViewContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ChartBillAndFee } from "./chart-bill-and-fee";

export const ChartFeeShippingOverview = observer(() => {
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
        dataOverView.chartFeeViewType = e.key
    }

    return <div className="w-full py-3">
        <div className="flex justify-between pb-3 px-4">
            <span className="font-medium">{t("total_bill_and_fee_partner")} </span>
            <div className="flex space-x-2">
                <span> {t("show")}: </span>
                <Dropdown
                    trigger={['click']}
                    menu={{
                        items: dataSort as any,
                        onClick: (e) => handleClick(e)
                    }} >
                    <button className='space-x-1 flex flex-row items-center'>
                        <span className="text-lmd font-medium">{dataSort?.find(x => x.key == dataOverView.chartFeeViewType)?.label}</span>
                        <IconBase icon="arrowdown" size={"16px"} />
                    </button>
                </Dropdown>
            </div>
        </div>
        <ChartBillAndFee />
    </div>

})