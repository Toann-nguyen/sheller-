import { currencyFormat } from "core-common";
import { useSaleReportTabContentContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ButtonSwitchFilter } from "src/modules/report/components/import-report/button-switch-filter";

export const ListItemByTimeTab = observer(() => {
    const { dataTab, onFilterData, dataWrapbyDate } = useSaleReportTabContentContext()
    const { t, } = useTranslation("sale-report");
    return <div className="w-full h-full flex flex-col">
        <div className=" h-full flex flex-row">
            <div className="flex flex-col">
                <div className="w-full  flex space-x-2 border-y py-1.5 px-2">
                    <div className="w-[200px] flex flex-col" >
                        <div className="flex flex-col items-start">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("staff")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("fullname", sortType)} />
                            </div>
                            <span className="invisible">1</span>
                        </div>
                    </div>
                    <div className="w-[180px] flex flex-col items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("cost_price")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("cost", sortType)} />
                            </div>
                            <span>1</span>
                        </div>
                    </div>
                    <div className="w-[180px] flex flex-col items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("sales_value")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("value_total", sortType)} />
                            </div>
                            <span>2</span>
                        </div>
                    </div>
                    <div className="w-[180px] flex flex-col items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("return")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("return_amount", sortType)} />
                            </div>
                            <span>3</span>
                        </div>
                    </div>
                    <div className="w-[180px] flex flex-col items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("discount")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("discount_amount", sortType)} />
                            </div>
                            <span>4</span>
                        </div>
                    </div>
                    <div className="w-[180px] flex flex-col items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("shipping_fee")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("shipping_fee", sortType)} />
                            </div>
                            <span>5</span>
                        </div>
                    </div>
                    <div className="w-[180px] flex flex-col items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("tax")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("tax_total", sortType)} />
                            </div>
                            <span>6</span>
                        </div>
                    </div>
                    <div className="w-[180px] flex flex-col items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("accounts_receivable")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("receivable_total", sortType)} />
                            </div>
                            <span>7=2-3-4-5+6</span>
                        </div>
                    </div>
                    <div className="w-[180px] flex flex-col items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("actual_revenue")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("paid_total", sortType)} />
                            </div>
                            <span>8</span>
                        </div>
                    </div>
                    <div className="w-[180px] flex flex-col items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("new_outstanding_debts")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("incur_new_debt", sortType)} />
                            </div>
                            <span>9=7-8</span>
                        </div>
                    </div>
                </div>
                <div className="w-full flex space-x-2 font-medium py-2  border-b z-10 shadow-md">
                    <span className="w-[200px] px-3 text-start">{t("total")}</span>
                    <span className="w-[180px] text-right">{currencyFormat(dataTab.totalCount?.cost || 0)}</span>
                    <span className="w-[180px] text-right">{currencyFormat(dataTab.totalCount?.value_total || 0)}</span>
                    <span className="w-[180px] text-right">{currencyFormat(dataTab.totalCount?.return_amount || 0)}</span>
                    <span className="w-[180px] text-right">{currencyFormat(dataTab.totalCount?.discount_amount || 0)}</span>
                    <span className="w-[180px] text-right">{currencyFormat(dataTab.totalCount?.shipping_fee || 0)}</span>
                    <span className="w-[180px] text-right">{currencyFormat(dataTab.totalCount?.tax_total || 0)}</span>
                    <span className="w-[180px] text-right">{currencyFormat(dataTab.totalCount?.receivable_total || 0)}</span>
                    <span className="w-[180px] text-right">{currencyFormat(dataTab.totalCount?.paid_total || 0)}</span>
                    <span className="w-[180px] text-right">{currencyFormat(dataTab.totalCount?.incur_new_debt || 0)}</span>
                </div>
                <div className="w-full h-full ">
                    {dataWrapbyDate.map((item, index) => (
                        <div className="flex flex-col" key={index}>
                            <div className="p-2 px-3 border-b border-gray-100 bg-blue-50">
                                <span>{moment(item.date).format('DD/MM/YYYY')} - {item.data.length} {t("order")}</span>
                            </div>
                            {item?.data.map((item, index) =>
                                <div key={index} className=" flex space-x-2 py-2  border-b-1">
                                    <span className="w-[200px] px-3 text-start">#{item?.code}</span>
                                    <span className="w-[180px] text-right">{currencyFormat(item?.cost)} </span>
                                    <span className="w-[180px] text-right">{currencyFormat(item?.value_total)} </span>
                                    <span className="w-[180px] text-right">{currencyFormat(item?.return_amount)} </span>
                                    <span className="w-[180px] text-right">{currencyFormat(item?.discount_amount)} </span>
                                    <span className="w-[180px] text-right">{currencyFormat(item?.shipping_fee)} </span>
                                    <span className="w-[180px] text-right">{currencyFormat(item?.tax_total)} </span>
                                    <span className="w-[180px] text-right">{currencyFormat(item?.receivable_total)} </span>
                                    <span className="w-[180px] text-right">{currencyFormat(item?.paid_total)} </span>
                                    <span className="w-[180px] text-right">{currencyFormat(item?.incur_new_debt)} </span>
                                </div>)}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
})