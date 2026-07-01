import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { useSaleReportTabContentContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ButtonSwitchFilter } from "src/modules/report/components/import-report/button-switch-filter";

export const ListItemByOrderTab = observer(() => {
    const { data, dataTab, onFilterData } = useSaleReportTabContentContext()
    const { t, } = useTranslation("sale-report");
    let fakdeData = [
        {
            id: ORDER_TYPE.TYPE_POS,
            name: "POS"
        },
        {
            id: ORDER_TYPE.TYPE_TELESALES,
            name: "Telesale"
        },
        {
            id: ORDER_TYPE.TYPE_COD,
            name: "Cod"
        },
        {
            id: ORDER_TYPE.TYPE_RESELLER,
            name: "Reseller"
        },
        {
            id: ORDER_TYPE.TYPE_PARTNER,
            name: "Partner"
        },
        {
            id: ORDER_TYPE.TYPE_CHAT,
            name: "Chat"
        },
    ]

    return <div className="w-full h-full flex flex-col ">
        <div className=" h-full flex flex-row">
            <div className="flex flex-col">
                <div className="w-full flex flex-row border-y py-1">
                    <div className="w-[170px] flex-none flex flex-col py-1" >
                        <div className="flex flex-row items-center px-3 space-x-1">
                            <span>{t("order")}</span>
                            <ButtonSwitchFilter onChange={(sortType) => onFilterData("code", sortType)} />
                        </div>
                        <span></span>
                    </div>
                    <div className="w-[170px] flex-none flex flex-col py-1 items-center" >
                        <div className="flex flex-row items-center px-3 space-x-1">
                            <span>{t("sales_date")}</span>
                            <ButtonSwitchFilter onChange={(sortType) => onFilterData("created_at", sortType)} />
                        </div>
                    </div>
                    <div className="w-[170px] flex-none flex flex-col py-1 items-end" >
                        <div className="flex flex-row items-center px-3 space-x-1">
                            <span>{t("buyer_name")}</span>
                            <ButtonSwitchFilter onChange={(sortType) => onFilterData("buyer_name", sortType)} />
                        </div>
                    </div>
                    <div className="w-[170px] flex-none flex flex-col py-1 items-end" >
                        <div className="flex flex-row items-center px-3 space-x-1">
                            <span>{t("buyer_email")}</span>
                            <ButtonSwitchFilter onChange={(sortType) => onFilterData("buyer_email", sortType)} />
                        </div>
                    </div>
                    <div className="w-[170px] flex-none flex flex-col py-1 items-end" >
                        <div className="flex flex-row items-center px-3 space-x-1">
                            <span>{t("buyer_phone_number")}</span>
                            <ButtonSwitchFilter onChange={(sortType) => onFilterData("buyer_phone_number", sortType)} />
                        </div>
                    </div>

                    <div className="w-[170px] flex-none flex flex-col py-1 items-end" >
                        <div className="flex flex-row items-center px-3 space-x-1">
                            <span>{t("created_by_name")}</span>
                            <ButtonSwitchFilter onChange={(sortType) => onFilterData("created_by_name", sortType)} />
                        </div>
                    </div>
                    <div className="w-[170px] flex-none flex flex-col py-1 items-end" >
                        <div className="flex flex-row items-center px-3 space-x-1">
                            <span>{t("created_by_email")}</span>
                            <ButtonSwitchFilter onChange={(sortType) => onFilterData("created_by_email", sortType)} />
                        </div>
                    </div>


                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("cost_price")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("cost", sortType)} />
                            </div>
                            <span>1</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("sales_value")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("value_total", sortType)} />
                            </div>
                            <span>2</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("return")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("return_amount", sortType)} />
                            </div>
                            <span>3</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("discount")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("discount_amount", sortType)} />
                            </div>
                            <span>4</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("shipping_fee")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("shipping_fee", sortType)} />
                            </div>
                            <span>5</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("tax")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("tax_total", sortType)} />
                            </div>
                            <span>6</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("accounts_receivable")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("receivable_total", sortType)} />
                            </div>
                            <span>7=2-3-4-5+6</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("actual_revenue")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("paid_total", sortType)} />
                            </div>
                            <span>8</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("new_outstanding_debts")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("incur_new_debt", sortType)} />
                            </div>
                            <span>9=7-8</span>
                        </div>
                    </div>
                </div>
                <div className=" flex font-medium py-2 flex-row border-b shadow-md">
                    <span className="w-[170px] px-3 flex-none text-start">{t("total")}</span>
                    <span className="w-[170px] text-right px-3 flex-none">{ }</span>
                    <span className="w-[170px] text-right px-3 flex-none">{ }</span>
                    <span className="w-[170px] text-right px-3 flex-none">{ }</span>
                    <span className="w-[170px] text-right px-3 flex-none">{ }</span>
                    <span className="w-[170px] text-right px-3 flex-none">{ }</span>
                    <span className="w-[170px] text-right px-3 flex-none">{ }</span>
                    <span className="w-[170px] text-right px-3 flex-none">{currencyFormat(dataTab.totalCount?.cost || 0)}</span>
                    <span className="w-[170px] text-right px-3 flex-none">{currencyFormat(dataTab.totalCount?.value_total || 0)}</span>
                    <span className="w-[170px] text-right px-3 flex-none">{currencyFormat(dataTab.totalCount?.return_amount || 0)}</span>
                    <span className="w-[170px] text-right px-3 flex-none">{currencyFormat(dataTab.totalCount?.discount_amount || 0)}</span>
                    <span className="w-[170px] text-right px-3 flex-none">{currencyFormat(dataTab.totalCount?.shipping_fee || 0)}</span>
                    <span className="w-[170px] text-right px-3 flex-none">{currencyFormat(dataTab.totalCount?.tax_total || 0)}</span>
                    <span className="w-[170px] text-right px-3 flex-none">{currencyFormat(dataTab.totalCount?.receivable_total || 0)}</span>
                    <span className="w-[170px] text-right px-3 flex-none">{currencyFormat(dataTab.totalCount?.paid_total || 0)}</span>
                    <span className="w-[170px] text-right px-3 flex-none">{currencyFormat(dataTab.totalCount?.incur_new_debt || 0)}</span>
                </div>
                <div className="h-full">
                    {data.map((item, index) =>
                        <div key={index} className="flex flex-row py-2 border-b">
                            <span className="w-[170px] px-3 flex-none text-left">{item?.code}</span>
                            <span className="w-[170px] text-center flex-none">{moment(item?.created_at).format('DD/MM/YYYY')}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{item.buyer_name}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{item.buyer_email}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{item.buyer_phone_number}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{item.created_by_name}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{item.created_by_email}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{currencyFormat(item?.cost)}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{currencyFormat(item?.value_total)}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{currencyFormat(item?.return_amount)}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{currencyFormat(item?.discount_amount)}</span>
                            <span className="w-[170px] px-3 text-right flex-none">{currencyFormat(item?.shipping_fee)} </span>
                            <span className="w-[170px] px-3 text-right flex-none">{currencyFormat(item?.tax_total)} </span>
                            <span className="w-[170px] px-3 text-right flex-none">{currencyFormat(item?.receivable_total)} </span>
                            <span className="w-[170px] px-3 text-right flex-none">{currencyFormat(item?.paid_total)} </span>
                            <span className="w-[170px] px-3 text-right flex-none">{currencyFormat(item?.incur_new_debt)} </span>
                        </div>)}

                </div>
            </div>
        </div>
    </div >
})