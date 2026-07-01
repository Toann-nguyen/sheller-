import { currencyFormat } from "core-common";
import { useSaleReportTabContentContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonSwitchFilter } from "src/modules/report/components/import-report/button-switch-filter";

export const ListItemBySaleStaff = observer(() => {
    const { data, dataView, dataTab, onFilterData } = useSaleReportTabContentContext()
    const { t, } = useTranslation("sale-report");
    return <div className="w-full h-full flex flex-col">
        <div className=" h-full flex flex-row">
            <div className="flex flex-col">
                <div className="w-full  flex border-y py-1">
                    <div className="w-[190px] flex-none flex px-2 flex-col items-start">
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("staff")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("fullname", sortType)} />
                            </div>
                            <span className="invisible">1</span>
                        </div>
                    </div>
                    <div className="w-[140px] flex flex-col items-end">
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("order_count")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("cost", sortType)} />
                            </div>
                            <span className="invisible">1</span>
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
                <div className=" flex font-medium py-2  border-b shadow-md">
                    <span className="w-[190px] px-2 flex-none text-start">{t("total")}</span>
                    <span className="w-[140px] px-2 flex-none text-right">{dataTab.totalCount?.order_count || 0}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab.totalCount?.cost || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab.totalCount?.value_total || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab.totalCount?.return_amount || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab.totalCount?.discount_amount || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab.totalCount?.shipping_fee || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab.totalCount?.tax_total || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab.totalCount?.receivable_total || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab.totalCount?.paid_total || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab.totalCount?.incur_new_debt || 0)}</span>
                </div>
                <div className="w-full h-full ">
                    {data.map((item, index) =>
                        <div key={index} className=" flex py-2  border-b">
                            <span className="w-[190px] px-2 flex-none text-start">{item?.fullname} </span>
                            <span className="w-[140px] px-2 flex-none text-right">{item?.order_count} </span>
                            <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(Number(item?.cost))} </span>
                            <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(Number(item?.value_total))} </span>
                            <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(Number(item?.return_amount))} </span>
                            <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(Number(item?.discount_amount))} </span>
                            <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(Number(item?.shipping_fee))} </span>
                            <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(Number(item?.tax_total))} </span>
                            <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(Number(item?.receivable_total))} </span>
                            <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(Number(item?.paid_total))} </span>
                            <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(Number(item?.incur_new_debt))} </span>
                        </div>)}
                </div>
            </div>
        </div>
    </div>
})