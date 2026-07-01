import classNames from "classnames";
import { ContactModel } from "core-model";
import {
    CommonSeriesSettings,
    Legend,
    PolarChart,
    Series,
    Tooltip
} from 'devextreme-react/polar-chart';
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
    contact?: ContactModel;
}

export const ContactQualityRate = observer(({ contact }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const productionData = [{
        arg: t("number_of_times"),
        default: 5,
        customer: 2.3
    }, {
        arg: t("level"),
        default: 5,
        customer: 6.7
    }, {
        arg: t("quantity"),
        default: 5,
        customer: 7.3
    }, {
        arg: t("satisfaction"),
        default: 5,
        customer: 5.4
    }, {
        arg: t("interaction"),
        default: 5,
        customer: 2.3
    }];
    return (
        <div className="flex flex-row space-x-10 py-5">
            <div className="w-1/2">
                <PolarChart
                    width={"100%"}
                    height={"300px"}
                    id="chart"
                    dataSource={productionData}
                    useSpiderWeb={true}
                >
                    <CommonSeriesSettings type="line" />
                    <Series
                        key={"customer"}
                        valueField={"customer"}
                        name={t("customer") || ""}
                        color={"#ED6E33"}
                    />
                    <Series
                        key={"default"}
                        valueField={"default"}
                        name={t("average") || ""}
                        color={"#174291"}
                    />
                    <Tooltip enabled={true} />
                    <Legend
                        verticalAlignment="bottom"
                        horizontalAlignment="center"
                        itemTextPosition="right"
                    />

                </PolarChart>
            </div>
            <div className="w-1/2 flex flex-col items-start justify-center space-y-2.5">
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd">{t("number_of_times")}:</span>
                    <span className="text-lmd">2.3 {t("times") + " / " + t("year")}</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd">{t("quantity")}:</span>
                    <span className="text-lmd">7.3 {t("times") + " / " + t("year")}</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd">{t("satisfaction")}:</span>
                    <span className="text-lmd">5.4 </span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd">{t("interaction")}:</span>
                    <span className="text-lmd">2.3 {t("times") + " / " + t("year")}</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd">{t("level")}:</span>
                    <div className="flex flex-row items-center relative">
                        {Array.from({ length: 10 }).map((item, index) => {
                            return (
                                <div className={classNames("w-6 h-3 cursor-pointer",
                                    { "bg-red-400": index < 2 ? true : false },
                                    { "bg-orange-400": (index >= 2 && index < 4) ? true : false },
                                    { "bg-yellow-300": (index >= 4 && index < 6) ? true : false },
                                    { "bg-green-200": (index >= 6 && index < 8) ? true : false },
                                    { "bg-green-400": (index >= 8 && index < 10) ? true : false },
                                )}
                                    key={index}
                                    onClick={() => {
                                    }} ></div>
                            )
                        })}
                        <div className="w-[2px] h-5 bg-black absolute left-[70%]">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
})