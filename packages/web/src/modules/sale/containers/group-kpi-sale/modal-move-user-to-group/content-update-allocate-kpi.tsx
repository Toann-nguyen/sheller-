import { Dropdown } from "antd";
import { currencyFormat } from "core-common";
import { AllocateKPIModel, OptionKPIModel } from "core-model";
import { KPI_API } from "core-server";
import { observer } from "mobx-react";
import moment, { Moment } from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerAnt } from "web-components";
interface IProps {
    item: AllocateKPIModel;
    date: Moment;
    setDate: (value: Moment) => void;
    kpiId: string | undefined;
    setKpiId: (value: string | undefined) => void;
}
export const ContentUpdateAllocateKPI = observer(({ item, date, setDate, kpiId, setKpiId }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "allocate" });
    let [resultKPI, setResultKPI] = useState<{ criteria_id: number, criteria_name: string, achieve: number, percent_complete: number }[]>([]);
    let [detailKPI, setDetailKPI] = useState<OptionKPIModel>();
    let [listKPI, setListKPI] = useState<OptionKPIModel[]>([]);


    useEffect(() => {
        KPI_API.getKPIs({ page: 1, page_size: 1000 }).then((res) => {
            if (res.Status) {
                setListKPI(res.Data.data);
            }
        })
    }, [])

    useEffect(() => {
        if (item.kpi?.kpi_sale_id)
            KPI_API.getKPI(item.kpi?.kpi_sale_id).then((res) => {
                if (res.Status) {
                    setDetailKPI(res.Data.data);
                }
            })
    }, [item.kpi?.kpi_sale_id])

    useEffect(() => {
        if (item.id)
            KPI_API.getResultKPIForSale(item.id!).then((res) => {
                if (res.Status) {
                    setResultKPI(res.Data.data);
                }
            })
    }, [])

    return <div className="flex flex-row pt-4 w-full h-full">
        <div className="w-1/2  flex flex-col border-r pr-3 space-y-5">
            <div className="flex flex-col space-y-2">
                <span className="font-medium text-llg">{t("kpi_now")}</span>
                <span className="font-medium text-lmd">{detailKPI?.name}</span>
                {detailKPI?.criterias?.map((criteria, index) =>
                    <div key={index} className="text-gray-700 text-lmd flex flex-row items-center justify-between">
                        <span>{criteria.criteria_name}: {currencyFormat(criteria.target_mark)}</span>
                        <span>{criteria.proportion}%</span>
                    </div>
                )}
            </div>

            <div className="flex flex-col space-y-2">
                <span className="font-medium text-llg">{t("result_kpi_now")}</span>
                {resultKPI.map((kpi, index) =>
                    <div key={index} className="text-gray-700 text-lmd flex flex-row items-center justify-between">
                        <span>{kpi.criteria_name}: {currencyFormat(kpi.achieve)}</span>
                        <span>{kpi.percent_complete}%</span>
                    </div>
                )}
            </div>
        </div>
        <div className="w-1/2 flex flex-col space-y-2 pl-3">
            <span className="font-medium text-llg">{t("kpi_new")}</span>
            <div className="flex flex-row space-x-2 text-gray-900">
                <span>{t("apply_date")}:</span>
                <div className="border-b">
                    <DatePickerAnt format="DD/MM/YYYY"
                        minimumDate={moment()}
                        value={date}
                        onChange={(value) => setDate(moment(value))}
                    />
                </div>
            </div>
            <Dropdown
                trigger={['click']}
                menu={{
                    items: listKPI.map((x => {
                        return {
                            key: x.id!,
                            label: x.name,
                        }
                    })),
                    onClick: (e) => {
                        setKpiId(e.key);
                    }
                }}
            >
                <div className="border-b">
                    {kpiId ?
                        <span>{listKPI.find(x => String(x.id) === kpiId)?.name}</span>
                        :
                        <span className="text-gray-400">{t("select_kpi")}</span>
                    }
                </div>
            </Dropdown>
        </div>
    </div>
})