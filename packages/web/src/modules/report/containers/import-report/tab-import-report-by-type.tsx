import classNames from "classnames";
import { formatMoney } from "core-common";
import { useImportReportContext } from "core-modules";
import { IMPORT_REPORT_CHART_VIEW_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { RenderTabConent } from "./render-tab-content";


export const TabImportReportByType = observer(() => {
    const { t, } = useTranslation("import-report");
    const { data } = useImportReportContext()
    const [activeIndex, setActiveIndex] = useState(IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT)

    const dataFTabType = [
        {
            key: IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT,
            title: t("product"),
            quantity: data.product_count,
            icon: "product-outline"
        },
        {
            key: IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR,
            title: t("import_bill"),
            quantity: data.import_list_count,
            icon: "bill-outline"
        },
        {
            key: IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME,
            title: t("history"),
            quantity: data.timeDayRangeRecentAmount,
            icon: "clock-outline"
        },
    ]

    return (
        <div className="w-full h-full flex flex-col " style={{ minHeight: 0 }}>
            <div className="flex flex-row flex-none w-full border-b border-gray-100">
                <div className="w-1/4 relative">
                    <div className="flex flex-col space-y-1 px-2 py-2 justify-center">
                        <span className="text-gray-600 text-md">{t("Total_import_value")}</span>
                        <span className="text-4xl font-medium text-blue-600">{formatMoney(Number(data.import_amount), 2)}</span>
                    </div>
                </div>
                <div className="w-3/4 flex flex-row gap-2">
                    {dataFTabType.map((item, index) => (
                        <div className={classNames("flex flex-row w-1/3 py-2",
                            { "border-green-400 border-b": item.key === activeIndex && item.key == IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT },
                            { "border-blue-400 border-b": item.key === activeIndex && item.key == IMPORT_REPORT_CHART_VIEW_TYPE.BY_USER },
                            { "border-orange-400 border-b": item.key === activeIndex && item.key == IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME },
                        )}
                            onClick={() => {
                                setActiveIndex(item.key)
                                data.switchNde = item.key
                            }
                            }
                            key={index}>
                            {IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT == item.key &&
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
                            {IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR == item.key &&
                                <div className={classNames("p-2 w-full flex flex-row space-x-3 items-center",
                                    { "bg-gray-50": activeIndex != item.key },
                                    { "bg-blue-50": activeIndex == item.key }
                                )}>
                                    <IconBase icon={item.icon} color={Colors.black} size={44} />
                                    <div className="flex flex-col space-y-1 w-full">
                                        <span className="text-md text-gray-600">{item.title}</span>
                                        <div className="flex flex-row w-full justify-between items-center">
                                            <span className="text-xl font-medium">{item.quantity}</span>
                                        </div>
                                    </div>
                                </div>
                            }
                            {IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME == item.key &&
                                <div className={classNames("p-2 w-full flex flex-row space-x-3 items-center",
                                    { "bg-gray-50": activeIndex != item.key },
                                    { "bg-orange-50 text-orange-400": activeIndex == item.key }
                                )}>
                                    <IconBase icon={item.icon} color={Colors.black} size={44} />
                                    <div className="flex flex-col space-y-1">
                                        <span className="text-md text-gray-600">{item.title}</span>
                                        <span className="text-xl font-medium">{item.quantity} {t("date_recently")}</span>
                                    </div>
                                </div>
                            }
                        </div>
                    ))}

                </div>
            </div>
            <div className="h-full w-full flex flex-col" >
                <div style={{ display: activeIndex === IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT ? 'block' : 'none' }}>
                    <RenderTabConent type={IMPORT_REPORT_CHART_VIEW_TYPE.BY_PRODUCT} />
                </div>
                <div style={{ display: activeIndex === IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR ? 'block' : 'none' }}>
                    <RenderTabConent type={IMPORT_REPORT_CHART_VIEW_TYPE.BY_VENDOR} />
                </div>
                <div style={{ display: activeIndex === IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME ? 'block' : 'none' }}>
                    <RenderTabConent type={IMPORT_REPORT_CHART_VIEW_TYPE.BY_TIME} />
                </div>
            </div>
        </div>
    )
})
