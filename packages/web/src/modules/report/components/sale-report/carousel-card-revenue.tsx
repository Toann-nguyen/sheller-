

import { Tooltip } from "antd";
import { formatMoney } from "core-common";
import { useSaleReportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import './card-carousel.css';

export const ReveueSlider = observer(() => {
    const { data } = useSaleReportContext()
    const { t, } = useTranslation("sale-report");
    var settings = {
        dots: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        speed: 500,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 5000,
    }

    return (
        <div className="w-full h-full px-3 py-2 ">
            <Slider {...settings} className=" custom-dots">
                <div className="">
                    <div className="flex flex-col pb-2 justify-center relative">
                        <span className="text-gray-600 text-md">{t("revenue")}</span>
                        <span className="text-4xl font-medium text-blue-600">{formatMoney(data.order_value_total)}</span>
                        <div className="flex flex-row justify-normal ">
                            <span className="text-lg text-gray-600 absolute right-0 bottom-0">{formatMoney(data.order_value_total_all || 0)}</span>
                        </div>
                    </div>
                </div>
                <div className="">
                    <div className="flex flex-col pb-2 justify-center relative">
                        <span className="text-gray-600 text-md">{t("det_new")}</span>
                        <Tooltip title={t("total_det_alltime")}>
                            <span className="text-4xl font-medium text-blue-600">{formatMoney(data.incurred_debt_total || 0)}</span>
                        </Tooltip>
                        <div className="flex flex-row justify-normal ">
                            <Tooltip title={t("total_det_in_period")}>
                                <span className="text-lg text-gray-600 absolute right-0 bottom-0">{formatMoney(data.incurred_debt_total_all || 0)}</span>
                            </Tooltip>
                        </div>
                    </div>
                </div>
                <div className="">
                    <div className="flex flex-col pb-2 justify-center relative">
                        <span className="text-gray-600 text-md">{t("actual_revenue")}</span>
                        <Tooltip title={t("total_real_revicevable_alltime")}>
                            <span className="text-4xl font-medium text-blue-600">{formatMoney(data.order_income_sheet_total || 0)}</span>
                        </Tooltip>
                        <div className="flex flex-row justify-normal ">
                            <Tooltip title={t("total_real_revicevable_in_period")}>
                                <span className="text-lg text-gray-600 absolute right-0 bottom-0">{formatMoney(data.order_income_sheet_total_all || 0)}</span>
                            </Tooltip>
                        </div>
                    </div>
                </div>
            </Slider>
        </div>
    );
})
