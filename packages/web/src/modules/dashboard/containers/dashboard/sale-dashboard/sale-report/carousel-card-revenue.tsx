import { Tooltip } from "antd";
import classNames from "classnames";
import { formatMoney } from "core-common";
import { useDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
export const ReveueSlider = observer(() => {
    const { data } = useDashboardContext();
    const [t,] = useTranslation("sale-report");
    const [activeKey, setActiveKey] = useState(0)
    return (
        <div className="relative">
            <div className="absolute z-50 right-0 bottom-0 gap-x-1 flex flex-row">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i}
                        onClick={() => { setActiveKey(i) }}
                        className={classNames("w-[8px] h-[8px] cursor-pointer rounded-full",
                            { "bg-blue-600": activeKey === i },
                            { "bg-gray-300": activeKey !== i }
                        )} />
                ))}
            </div>

            <Carousel
                showThumbs={false}
                selectedItem={activeKey}
                className="h-[86px]"
                autoPlay
                infiniteLoop
                showArrows={false}
                showStatus={false}
                showIndicators={false}
                onChange={(index) => setActiveKey(index)}
            >
                <div key={0} className="flex flex-col h-[86px] pb-2 relative">
                    <div className="flex flex-col items-start">
                        <span className="text-gray-600 text-lmd">{t("revenue")}</span>
                        <span className="text-4xl font-medium text-blue-600">{formatMoney(data.order_value_total || "0")}</span>
                    </div>
                </div>
                <div key={1} className="flex flex-col pb-2 h-[86px] relative">
                    <div className="flex flex-col items-start">
                        <span className="text-gray-600 text-lmd">{t("det_new")}</span>
                        <Tooltip placement="topRight" key={"total_det_alltime"} title={t("total_det_alltime")}>
                            <span className="text-4xl font-medium text-blue-600">{formatMoney(data.total_bill_amount_unpaid_all_time || "0")}</span>
                        </Tooltip>
                    </div>
                    <div className="flex flex-row h-[86px] justify-normal ">
                        <Tooltip key={"total_det_in_period"} title={t("total_det_in_period")}>
                            <span className="text-xl text-gray-600 absolute right-0 bottom-4">{formatMoney(data.total_bill_amount_unpaid_in_period || "0")}</span>
                        </Tooltip>
                    </div>
                </div>
                <div key={2} className="flex flex-col h-[86px] pb-2 relative">
                    <div className="flex flex-col items-start">
                        <span className="text-gray-600 text-lmd">{t("actual_revenue")}</span>
                        <Tooltip placement="topRight" key={"total_real_revicevable_alltime"} title={t("total_real_revicevable_alltime")}>
                            <span className="text-4xl font-medium text-blue-600">{formatMoney(data.total_bill_amount_paid_all_time || "0")}</span>
                        </Tooltip>
                    </div>
                    <div className="flex flex-row justify-normal ">
                        <Tooltip key={"total_real_revicevable_in_period"} title={t("total_real_revicevable_in_period")}>
                            <span className="text-xl text-gray-600 absolute right-0 bottom-4">{formatMoney(data.total_bill_amount_paid_in_period || "0")}</span>
                        </Tooltip>
                    </div>
                </div>
            </Carousel>
        </div>
    );
})
