import { Tooltip } from "antd";
import classNames from "classnames";
import { SaleReportTabContentProvider, useSaleReportContext } from "core-modules";
import { SALE_REPORT_CHART_VIEW_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ReveueSlider } from "../../components/sale-report/carousel-card-revenue";
import "./datagrid-header.css";
import { ListEmployeeContent } from "./list-employee-content";
import { ListOrderContent } from "./list-order-content";
import { ListProductContent } from "./list-product-content";
import { ListTimeContent } from "./list-time-content";

export const TabSaleReport = observer(() => {
    const { t, } = useTranslation("sale-report");
    const { data } = useSaleReportContext()
    const [activeIndex, setActiveIndex] = useState(SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT)

    const dataFTabType = [
        {
            key: SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT,
            title: t("product"),
            quantity: data.product_count,
            icon: "product-outline"
        },
        {
            key: SALE_REPORT_CHART_VIEW_TYPE.BY_USER,
            title: t("business"),
            quantity: data.sale_user_count,
            totalSale: data.user_count,
            icon: "profile-outline"
        },
        {
            key: SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER,
            title: t("order"),
            quantity: data.order_count,
            icon: "bill-outline"
        },
        {
            key: SALE_REPORT_CHART_VIEW_TYPE.BY_TIME,
            title: t("recently"),
            quantity: data.timeDayRangeRecentAmount,
            icon: "clock-outline"
        },
    ]
    return (
        <div className="w-full h-full flex flex-col ">
            <div className="flex flex-row flex-none w-full border-b border-gray-100">
                <div className="w-1/5 h-[92px]">
                    <ReveueSlider />
                </div>
                <div className="w-4/5 flex flex-row gap-2 h-[92px]">
                    {dataFTabType.map((item, index) => (
                        <div className={classNames("flex flex-row w-1/4 py-2",
                            { "border-green-400 border-b": item.key === activeIndex && item.key == SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT },
                            { "border-blue-400 border-b": item.key === activeIndex && item.key == SALE_REPORT_CHART_VIEW_TYPE.BY_USER },
                            { "border-purple-400 border-b": item.key === activeIndex && item.key == SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER },
                            { "border-orange-400 border-b": item.key === activeIndex && item.key == SALE_REPORT_CHART_VIEW_TYPE.BY_TIME },
                        )}
                            onClick={() => setActiveIndex(item.key)}
                            key={index}>
                            {SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT == item.key &&
                                <div className={classNames("p-2 w-full flex flex-row space-x-3 items-center",
                                    { "bg-gray-50": activeIndex != item.key },
                                    { "bg-green-50": activeIndex == item.key },
                                )}>
                                    <IconBase icon={item.icon} color={Colors.black} size={44} />
                                    <div className="flex flex-col space-y-1">
                                        <span className="text-md text-gray-600">{item.title}</span>
                                        <span className="text-xl font-medium">{item.quantity}</span>
                                    </div>
                                </div>
                            }
                            {SALE_REPORT_CHART_VIEW_TYPE.BY_USER == item.key &&
                                <div className={classNames("p-2 w-full flex flex-row space-x-3 items-center",
                                    { "bg-gray-50": activeIndex != item.key },
                                    { "bg-blue-50": activeIndex == item.key }
                                )}>
                                    <IconBase icon={item.icon} color={Colors.black} size={44} />
                                    <div className="flex flex-col space-y-1 w-full">
                                        <span className="text-md text-gray-600">{item.title}</span>
                                        <div className="flex flex-row w-full justify-between items-center">
                                            <Tooltip title={t("total_sale_staff")}>
                                                <span className="text-xl font-medium">{item.quantity}</span>
                                            </Tooltip>
                                            <Tooltip title={t("total_staff")}>
                                                <span className="text-llg text-gray-600">{item.totalSale}</span>
                                            </Tooltip>
                                        </div>
                                    </div>
                                </div>
                            }
                            {SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER == item.key &&
                                <div className={classNames("p-2 w-full flex flex-row space-x-3 items-center",
                                    { "bg-gray-50": activeIndex != item.key },
                                    { "bg-purple-50 text-purple-400": activeIndex == item.key }
                                )}>
                                    <IconBase icon={item.icon} color={Colors.black} size={44} />
                                    <div className="flex flex-col space-y-1">
                                        <span className="text-md text-gray-600">{item.title}</span>
                                        <span className="text-xl font-medium">{item.quantity}</span>
                                    </div>
                                </div>
                            }
                            {SALE_REPORT_CHART_VIEW_TYPE.BY_TIME == item.key &&
                                <div className={classNames("p-2 w-full flex flex-row space-x-3 items-center",
                                    { "bg-gray-50": activeIndex != item.key },
                                    { "bg-orange-50 text-orange-400": activeIndex == item.key }
                                )}>
                                    <IconBase icon={item.icon} color={Colors.black} size={44} />
                                    <div className="flex flex-col space-y-1">
                                        <span className="text-md text-gray-600">{item.title}</span>
                                        <span className="text-xl font-medium">{item.quantity} {t("date")}</span>
                                    </div>
                                </div>
                            }
                        </div>

                    ))}

                </div>
            </div>
            {/* <FilterToolbarSaleReport context={SaleReportContext} /> */}
            <div className="h-full w-full flex flex-col mt-2" >
                <div className="w-full h-full " style={{ display: activeIndex === SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT ? 'block' : 'none' }}>
                    <SaleReportTabContentProvider type={SALE_REPORT_CHART_VIEW_TYPE.BY_PRODUCT}>
                        <ListProductContent />
                    </SaleReportTabContentProvider>
                </div>
                <div className="w-full h-full " style={{ display: activeIndex === SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER ? 'block' : 'none' }}>
                    <SaleReportTabContentProvider type={SALE_REPORT_CHART_VIEW_TYPE.BY_ORDER}>
                        <ListOrderContent />
                    </SaleReportTabContentProvider>
                </div>
                <div className="w-full h-full " style={{ display: activeIndex === SALE_REPORT_CHART_VIEW_TYPE.BY_TIME ? 'block' : 'none' }}>
                    <SaleReportTabContentProvider type={SALE_REPORT_CHART_VIEW_TYPE.BY_TIME}>
                        <ListTimeContent />
                    </SaleReportTabContentProvider>
                </div>
                <div className="w-full h-full " style={{ display: activeIndex === SALE_REPORT_CHART_VIEW_TYPE.BY_USER ? 'block' : 'none' }}>
                    <SaleReportTabContentProvider type={SALE_REPORT_CHART_VIEW_TYPE.BY_USER}>
                        <ListEmployeeContent />
                    </SaleReportTabContentProvider>
                </div>
            </div>
        </div>
    )
})
