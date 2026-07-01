import { Progress } from "antd";
import classNames from "classnames";
import { formatMoney } from "core-common";
import { useDashboardSaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const OverviewDashboardSale = observer(() => {
    const [t,] = useTranslation("dashboard", { keyPrefix: "dashboard_sale" });
    let { data } = useDashboardSaleContext();
    return <div className="grid grid-cols-5 p-3 border gap-x-3 rounded">
        <div className="h-[96px] rounded flex flex-col px-3 space-x-2 relative">
            <div className="flex flex-row space-x-2 items-end">
                <div className="">
                    <IconBase icon="KPI-outline" size={48} color={Colors.blue[600]} />
                </div>
                <div className="flex flex-col h-full pt-3">
                    <span className="text-lmd text-gray-500">{t("target_is_month")}</span>
                    <div className="flex flex-row items-end space-x-2">
                        <span className="text-gray-700 font-medium text-[36px] leading-[40px]">{formatMoney(data.overviewData.kpi?.total || 0)}</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-row space-x-3">
                <Progress percent={(data.overviewData.kpi?.value || 0) / (data.overviewData.kpi?.total || 0) * 100} showInfo={false} strokeColor={Colors.blue[600]} />
                <span className="text-llg text-gray-500 font-medium">{formatMoney(data.overviewData.kpi?.value || 0)}</span>
            </div>
        </div>
        <div className="h-[96px] bg-green-50 rounded flex flex-col px-3 space-x-2">
            <div className="flex flex-row space-x-2 items-end">
                <div className="">
                    <IconBase icon="pricing-outline" size={48} color={Colors.green[500]} />
                </div>
                <div className="flex flex-col h-full pt-3">
                    <span className="text-lmd text-gray-500">{t("real_revenue")}</span>
                    <div className="flex flex-row items-end space-x-2">
                        <span className={classNames(" font-medium text-[36px] leading-[40px]",
                            { "text-red-400": !data.overviewData?.real_revenue?.percentage || data.overviewData?.real_revenue?.percentage < 20 },
                            { "text-red-300": data.overviewData?.real_revenue?.percentage && data.overviewData?.real_revenue?.percentage >= 20 && data.overviewData?.real_revenue?.percentage < 40 },
                            { "text-orange-400": data.overviewData?.real_revenue?.percentage && data.overviewData?.real_revenue?.percentage >= 40 && data.overviewData?.real_revenue?.percentage < 70 },
                            { "text-lime-400": data.overviewData?.real_revenue?.percentage && data.overviewData?.real_revenue?.percentage >= 70 && data.overviewData?.real_revenue?.percentage < 80 },
                            { "text-green-500": data.overviewData?.real_revenue?.percentage && data.overviewData?.real_revenue?.percentage >= 80 && data.overviewData?.real_revenue?.percentage < 100 },
                            { "text-blue-600": data.overviewData?.real_revenue?.percentage && data.overviewData?.real_revenue?.percentage == 100 }
                        )}
                        >{formatMoney(data.overviewData.real_revenue?.value || 0)}</span>
                        <span className="text-llg leading-[30px] text-gray-500 font-medium">{data.overviewData.real_revenue?.percentage || 0}%</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-row justify-end">
                <span className="text-llg text-gray-500 font-medium">{formatMoney(data.overviewData.real_revenue?.total_value || 0)}</span>
            </div>
        </div>
        <div className="h-[96px] bg-red-50 rounded flex flex-col px-3 space-x-2 relative">
            <div className="flex flex-row space-x-2 items-end">
                <div className="">
                    <IconBase icon="product-outline" size={48} color={Colors.orange[400]} />
                </div>
                <div className="flex flex-col h-full pt-3">
                    <span className="text-lmd text-gray-500">{t("total_order")}</span>
                    <div className="flex flex-row items-end space-x-2">
                        <span className="text-gray-700 font-medium text-[36px] leading-[40px]">{formatMoney(data.overviewData.order?.total || 0)}</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-row justify-end">
                <span className="text-llg text-gray-500 font-medium">{formatMoney(data.overviewData.order?.value || 0)}</span>
            </div>
        </div>
        <div className="h-[96px] bg-purple-100 rounded flex flex-col px-3 space-x-2 relative">
            <div className="flex flex-row space-x-2 items-end">
                <div className="">
                    <IconBase icon="profile-outline" size={48} color={Colors.purple[500]} />
                </div>
                <div className="flex flex-col h-full pt-3">
                    <span className="text-lmd text-gray-500">{t("contact_new")}</span>
                    <div className="flex flex-row items-end space-x-2">
                        <span className="text-gray-700 font-medium text-[36px] leading-[40px]">{formatMoney(data.overviewData.contact?.total || 0)}</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-row justify-end">
                <span className="text-llg text-gray-500 font-medium">{data.overviewData.contact?.customer || 0}</span>
                <span className="text-llg text-gray-500 font-medium">|</span>
                <span className="text-llg text-blue-600 font-medium">{data.overviewData.contact?.percentage || 0}%</span>
            </div>
        </div>
        <div className="h-[96px] bg-blue-50 rounded flex flex-col px-3 space-x-2 relative">
            <div className="flex flex-row space-x-2 items-end">
                <div className="">
                    <IconBase icon="call-outline" size={48} color={Colors.blue[600]} />
                </div>
                <div className="flex flex-col h-full pt-3">
                    <span className="text-lmd text-gray-500">{t("total_minute")}</span>
                    <div className="flex flex-row items-end space-x-2">
                        <span className="text-gray-700 font-medium text-[36px] leading-[40px]">{Math.round(data.overviewData.call?.value || 0)}</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-row justify-end">
                <span className="text-llg text-gray-500 font-medium">{Math.round(data.overviewData.call?.total || 0)}</span>
            </div>
        </div>
    </div>
})