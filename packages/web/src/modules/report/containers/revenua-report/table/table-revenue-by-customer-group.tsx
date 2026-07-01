import { currencyFormat } from "core-common";
import { useRevenueReportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const TableRevenueByCustomerGroup = observer(() => {
    const { t, } = useTranslation("revenue-report");
    const { data } = useRevenueReportContext()
    // const [closeModal, onCloseModal] = useState<boolean>(false)

    return <div className="w-full">
        <div className="w-full flex  items-end space-x-2 text-end border-y py-1.5">
            <button className="w-[40px]" onClick={() => { }}><IconBase icon={"settings-outline"} size={"13.3px"} /> </button>
            <span className="w-[10%] text-start">{t("customer_group")} </span>
            <span className="w-[10%] text-end">{t("sl_order")} </span>
            <span className="w-[12%] ">{t("money")} </span>
            <span className="w-[12%]">{t("stats3")} </span>
            <span className="w-[12%]">{t("tax")} </span>
            <span className="w-[11%]">{t("fee_reiverie")} </span>
            <span className="w-[11%]">{t("revenue")} </span>
            <span className="w-[13%]">{t("profit")} </span>
        </div>
        <div className="w-full flex  items-end space-x-2 text-end font-medium py-2  border-b-2 shadow-md">
            <button className="w-[40px]"> </button>
            <span className="w-[10%] text-start">{t("total")} </span>
            <span className="w-[10%] text-end">{data.getTotalOrderCount}</span>
            <span className="w-[12%] ">{currencyFormat(data.getTotalProductPriceAmount)}</span>
            <span className="w-[12%]">{currencyFormat(data.getTotalCost)}</span>
            <span className="w-[12%]">{currencyFormat(data.getTotalTaxAmount)}</span>
            <span className="w-[11%]">{currencyFormat(data.getTotalShippingFee)}</span>
            <span className="w-[11%]">{currencyFormat(data.getTotalRevenue)}</span>
            <span className="w-[13%]">{currencyFormat(data.getTotalGrossProfit)}</span>
        </div>
        <div className="w-full h-[400px] overflow-y-auto">
            {data.dataRevenueChartGroupByDateTime.map((item, index) =>
                <div key={index} className="w-full flex  items-end space-x-2 text-end  py-2  border-b-2">
                    <button className="w-[40px]"> </button>
                    <span className="w-[10%] text-start">{item.customer_group_name} </span>
                    <span className="w-[10%] text-end">{currencyFormat(item.order_count)} </span>
                    <span className="w-[12%] ">{currencyFormat(item.product_price_amount)}</span>
                    <span className="w-[12%]">{currencyFormat(item.total_cost)} </span>
                    <span className="w-[12%]">{currencyFormat(item.tax_amount)} </span>
                    <span className="w-[11%]">{currencyFormat(item.shipping_fee_amount)} </span>
                    <span className="w-[11%]">{currencyFormat(item.total_revenue)} </span>
                    <span className="w-[13%]">{currencyFormat(item.gross_profit)}</span>
                </div>)}
        </div>
        {/* <Modal
            closable={false}
            open={closeModal}
            footer={null}
            onCancel={() => {
                onCloseModal(false);
            }}
            className='ant-setting-rows'>
            <ModalSettingRows onCloseModal={(value) => onCloseModal(value)} />
        </Modal> */}
    </div>

})