import { currencyFormat } from 'core-common';
import { useSaleReportTabContentContext } from 'core-modules';
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonSwitchFilter } from 'src/modules/report/components/import-report/button-switch-filter';
import { ItemProductSaleReport } from 'src/modules/report/components/sale-report/product-report/item-product-sale-report';

export const ListItemByProductTab = observer(() => {
    const { data, dataTab, onFilterData } = useSaleReportTabContentContext()
    const { t, } = useTranslation("sale-report");
    return <div className="w-full h-full flex flex-col">
        <div className=" h-full flex flex-row">
            <div className="flex flex-col">
                <div className="w-full  flex border-y py-1">
                    <div className="w-[170px] flex-none flex px-2 flex-col items-start">
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("product_sku")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_sku", sortType)} />
                            </div>
                            <span className="invisible">1</span>
                        </div>
                    </div>
                    <div className="w-[250px] flex flex-col items-start">
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("product_name")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_name", sortType)} />
                            </div>
                            <span className="invisible">1</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-start" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("counting_unit")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_counting_unit_name", sortType)} />
                            </div>
                            <span className="invisible">1</span>
                        </div>
                    </div>
                    <div className="w-[170px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("quantity")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_count", sortType)} />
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
                                <span>{t("tax")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("tax_total", sortType)} />
                            </div>
                            <span>5</span>
                        </div>
                    </div>
                    <div className="w-[200px] flex flex-col space-x-1 items-end" >
                        <div className="flex flex-col items-center">
                            <div className="flex flex-row space-x-2 items-center">
                                <span>{t("value_amount")}</span>
                                <ButtonSwitchFilter onChange={(sortType) => onFilterData("value_amount", sortType)} />
                            </div>
                            <span>6=2-3-4+5</span>
                        </div>
                    </div>

                </div>
                <div className=" flex font-medium py-2  border-b shadow-md">
                    <span className="w-[170px] px-2 flex-none text-start">{t("total")}</span>
                    <span className="w-[250px] px-2 flex-none text-right">{ }</span>
                    <span className="w-[170px] px-2 flex-none text-right">{ }</span>
                    <span className="w-[170px] px-2 flex-none text-right">{dataTab?.totalCount?.quantity}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab?.totalCount?.cost || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab?.totalCount?.value_total || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab?.totalCount?.return_amount || 0)}</span>
                    <span className="w-[170px] px-2 flex-none text-right">{currencyFormat(dataTab?.totalCount?.tax_total || 0)}</span>
                    <span className="w-[200px] px-2 flex-none text-right">{currencyFormat(dataTab?.totalCount?.value_amount || 0)}</span>
                </div>
                <div className="w-full h-full ">
                    {dataTab.dataProductChart.map((item, index) =>
                        <ItemProductSaleReport key={index} item={item} />
                    )}
                </div>
            </div>
        </div>
    </div>
})