import { Dropdown } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { AllocateKPIModel } from "core-model";
import { KPI_API } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerAnt } from "web-components";

interface IProps {
    item: AllocateKPIModel;
    date?: moment.Moment;
    setDate: (value: moment.Moment) => void;
    levelId?: string;
    setLevelId: (value: string) => void;
}

export const ContentUpdateAllocateKPI = observer(({ item, date, setDate, levelId, setLevelId }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    const [levels, setLevels] = useState<any[]>([]);
    const [historyRevenue, setHistoryRevenue] = useState<{ type: string, value: string, revenue: number, kpi_revenue: number }[]>([]);
    useEffect(() => {
        KPI_API.getLevelsKPIs().then((res) => {
            setLevels(res.Data.data.sort((a, b) => a.id - b.id))
        })
    }, [])

    useEffect(() => {
        KPI_API.getRevenueKPIForSale(item.id).then((res) => {
            if (res.Status) {
                setHistoryRevenue(res.Data.data.sort((a, b) => a.value - b.value))
            }
        })
    }, [])

    return <div className="flex flex-col pt-4 w-full h-full space-y-2">
        <div className="flex flex-row space-x-2 text-gray-900">
            <span className="w-20 flex-none text-right">{t("current_level")}:</span>
            <span>{item.level?.level_name}</span>
        </div>
        <div className="flex flex-row space-x-2 text-gray-900">
            <span className="w-20 flex-none text-right">{t("new_level")}:</span>
            <Dropdown
                trigger={['click']}
                menu={{
                    items: levels.map((x) => ({ label: x.level_name, key: x.id })),
                    onClick: (item) => {
                        setLevelId(item.key);
                    }
                }}
            >
                <div className="border-b min-w-[115px] px-2">
                    {levelId ?
                        <span className="">{levels.find(x => String(x.id) === levelId)?.level_name}</span>
                        :
                        <span className="text-gray-400">{t("select_level")}</span>
                    }

                </div>
            </Dropdown>
        </div>
        <div className="flex flex-row space-x-2 text-gray-900">
            <span className="w-20 flex-none text-right">{t("apply_date")}:</span>
            <div className="border-b">
                <DatePickerAnt format="DD/MM/YYYY" className="border-b"
                    value={date}
                    minimumDate={moment()}
                    onChange={(value) => {
                        setDate(moment(value));
                    }}
                />
            </div>
        </div>
        <div className="flex flex-col bg-gray-50 p-4 space-y-2">
            <span className="font-medium">{t("revenue_3_month")}</span>
            <div className="grid grid-cols-4">
                <div className="flex flex-col space-y-2">
                    <span className="h-5">{" "}</span>
                    <span>{t("revenue")}({CURRENCY_MONEY.VND})</span>
                    <span>{t("kpi_revenue")}</span>
                </div>
                {historyRevenue.map((item, index) =>
                    <div key={index} className="flex flex-col space-y-2">
                        <span className="h-5">{t("month")} {item.value}</span>
                        <span>{currencyFormat(item.revenue)}</span>
                        <span>{item.value}%</span>
                    </div>
                )}

            </div>
        </div>

    </div >
})