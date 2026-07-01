import { Dropdown } from "antd";
import classNames from "classnames";
import { TimeTypeProductDetail, useStatisticalProductDetailContext } from "core-modules";
import { enUS, vi } from 'date-fns/esm/locale';
import { observer } from "mobx-react";
import moment from "moment";
import { DateRangePicker } from "react-date-range";
import { useTranslation } from "react-i18next";
import { useStores } from "web-store";

export const SortDateProductDetail = observer(() => {
    const { uiStore } = useStores();
    const { data } = useStatisticalProductDetailContext()
    const [t,] = useTranslation("product", { keyPrefix: "detail" });

    const dataDate = [
        {
            id: TimeTypeProductDetail.TODAY,
            label: t("today"),
            start: moment().startOf('day').valueOf(),
            end: moment().endOf('day').valueOf(),
        },
        {
            id: TimeTypeProductDetail.YESTERDAY,
            label: t("yesterday"),
            start: moment().add(-1, 'day').startOf('day').valueOf(),
            end: moment().add(-1, 'day').endOf('day').valueOf(),
        },
        {
            id: TimeTypeProductDetail.THIS_WEEK,
            label: t("this_week"),
            start: moment().startOf('week').valueOf(),
            end: moment().endOf('week').valueOf(),
        },
        {
            id: TimeTypeProductDetail.LAST_WEEK,
            label: t("last_week"),
            start: moment().add(-1, 'week').startOf('week').valueOf(),
            end: moment().add(-1, 'week').endOf('week').valueOf(),
        },
        {
            id: TimeTypeProductDetail.THIS_MONTH,
            label: t("this_month"),
            start: moment().startOf('month').valueOf(),
            end: moment().endOf('month').valueOf(),
        },
        {
            id: TimeTypeProductDetail.LAST_30_DAYS,
            label: t("last_30_days"),
            start: moment().add(-30, 'day').startOf('day').valueOf(),
            end: moment().endOf('day').valueOf(),
        },
        {
            id: TimeTypeProductDetail.LAST_60_DAYS,
            label: t("last_60_days"),
            start: moment().add(-60, 'day').startOf('day').valueOf(),
            end: moment().endOf('day').valueOf(),
        },
    ]
    const handleOnChange = (ranges) => {
        if (ranges) {
            data.filter!.timeDate.start = moment(ranges.range1.startDate).valueOf();
            data.filter!.timeDate.end = moment(ranges.range1.endDate).valueOf();
        }

    };
    const staticRanges = [
        {
            label: t("option"),
            range: () => ({
                startDate: new Date(),
                endDate: new Date(),
            }),
            isSelected: (date) => {
                return false;
            },
            key: "option",
        },
    ];

    return <div className="w-full p-2 space-x-3 flex flex-row items-center ">
        <span className=" flex font-medium text-llg w-[76px]">{t("time")}:</span>
        <div className=" w-full flex ">
            {dataDate.map((item, index) =>
                <button key={index} onClick={() => data.filter!.timeDate = item}
                    className={classNames("  py-1 px-3 ",
                        { " border-blue-600 border-b font-medium text-blue-600": data.filter!.timeDate.id === item.id }
                    )}

                >{item.label}</button>
            )}
            <Dropdown
                trigger={["click"]}
                placement="bottom"
                dropdownRender={() =>
                    <div>
                        <DateRangePicker
                            locale={uiStore.language === "vi" ? vi : enUS}
                            onChange={handleOnChange}
                            moveRangeOnFirstSelection={false}
                            months={2}
                            ranges={[{ startDate: new Date(data.filter?.timeDate.start!), endDate: new Date(data.filter?.timeDate.end!) }]}
                            direction="horizontal"
                            staticRanges={staticRanges}
                        />
                    </div>
                }>
                <button onClick={(e) => e.preventDefault()}
                    className="text-gray-700 flex flex-row items-center"
                >
                    <button onClick={() => { data.filter!.timeDate.id = TimeTypeProductDetail.OTHER }} className={classNames("  py-1 px-3 ",
                        { " border-blue-600 border-b font-medium text-blue-600": data.filter!.timeDate.id === TimeTypeProductDetail.OTHER }
                    )}
                    >{t("option")}</button>
                </button>
            </Dropdown>
        </div>
        {/* <div className="w-full flex text-lsm text-gray-500">
            <span>{t("see_info")}: 3092</span>
        </div> */}
    </div>
})