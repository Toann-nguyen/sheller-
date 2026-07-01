
import { DatePicker } from 'antd';
import classNames from "classnames";
import { useReportKPISaleContext } from "core-modules";
import dayjs from 'dayjs';
import { observer } from "mobx-react";
import moment from 'moment';
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, WeekPicker } from "web-components";
const { RangePicker } = DatePicker;
interface IProp {
    type: "group" | "personal"
}
export const FilterKPIReport = observer(({ type }: IProp) => {
    const [t] = useTranslation("report-kpi-sale");
    const { data, onRefreshPersonal, onRefreshGroup } = useReportKPISaleContext();
    const dataFrequency = [
        {
            id: 1,
            name: t('weekly')
        },
        {
            id: 2,
            name: t('monthly')
        },
        {
            id: 3,
            name: t('quarterly')
        },
        {
            id: 4,
            name: t('yearly')
        }
    ]

    return <div className="flex flex-col">
        <div className="p-3 border-b">
            <div className="flex flex-row border rounded-md h-9 items-center px-2 w-[400px] space-x-2">
                <IconBase icon="search-outline" size={16} color={Colors.gray[700]} />
                <input className="focus:outline-none w-full"
                    placeholder={t('search')!}
                />
            </div>
        </div>
        <div className="h-10 items-center px-3 flex flex-row space-x-2.5 border-b">
            <div className="flex flex-row items-center space-x-1">
                <IconBase icon="diamond-outline" size={16} color={Colors.gray[500]} />
                <span className="font-medium text-gray-500">{t("frequency")}:</span>
            </div>
            <div className="flex flex-row items-center space-x-2.5">
                {dataFrequency.map((item, index) =>
                    <button key={index}
                        onClick={() => {
                            data.filter.frequency = item.id
                            if (item.id === 1) {
                                data.filter.start_date = moment().startOf('isoWeek').format('YYYY-MM-DD');
                                data.filter.end_date = moment().endOf('isoWeek').format('YYYY-MM-DD');
                            }
                            if (item.id === 2) {
                                data.filter.start_date = dayjs().add(-1, "months").startOf("month").format("YYYY-MM-DD");
                                data.filter.end_date = dayjs().endOf('month').format("YYYY-MM-DD");
                            }
                            if (item.id === 3) {
                                data.filter.start_date = moment().add(-1, "quarter").startOf('quarter').format("YYYY-MM-DD");
                                data.filter.end_date = moment().endOf("quarter").format("YYYY-MM-DD");
                            }
                            if (item.id === 4) {
                                data.filter.start_date = moment().add(-1, "year").startOf('year').format("YYYY-MM-DD");
                                data.filter.end_date = moment().endOf("year").format("YYYY-MM-DD");
                            }
                            if (type === "personal")
                                onRefreshPersonal();
                            else
                                onRefreshGroup();
                        }}
                        className={classNames("px-2.5 py-1 rounded-full text-lmd", {
                            "bg-blue-100 text-blue-600": data.filter.frequency === item.id,
                            "bg-gray-50 text-gray-700": data.filter.frequency !== item.id,
                        })}
                    >
                        <span>{item.name}</span>
                    </button>
                )}
            </div>
        </div>
        <div className='px-3 h-10 border-b flex flex-row items-center space-x-2'>
            <div className='flex flex-row items-center space-x-1'>
                <IconBase icon="detail-3" size={16} color={Colors.gray[500]} />
                <span className='text-gray-500 font-medium'>{t("time")}:</span>
            </div>
            {data.filter.frequency === 1 &&
                <div className='flex flex-row items-center space-x-2'>
                    <span className='text-gray-500'>{t("from")}:</span>
                    <WeekPicker
                        className='text-gray-900 border-b'
                        value={moment(data.filter.start_date)}
                        onChange={(value) => {
                            let time = value.startOf('isoWeek').format('YYYY-MM-DD')
                            data.filter.start_date = time;
                            if (moment(data.filter.start_date).isAfter(moment(data.filter.end_date))) {
                                data.filter.end_date = moment(time).add(1, "weeks").format("YYYY-MM-DD");
                            }
                            if (type === "personal")
                                onRefreshPersonal();
                            else
                                onRefreshGroup();
                        }}
                    />
                    <span className='text-gray-500'>{t("to").toLocaleLowerCase()}:</span>
                    <WeekPicker
                        className='text-gray-900 border-b'
                        value={moment(data.filter.end_date)}
                        onChange={(value) => {
                            let time = value.endOf('isoWeek').format('YYYY-MM-DD')
                            data.filter.end_date = time;
                            if (moment(data.filter.end_date).isBefore(moment(data.filter.start_date))) {
                                data.filter.start_date = moment(time).add(-1, "weeks").format("YYYY-MM-DD");
                            }
                            if (type === "personal")
                                onRefreshPersonal();
                            else
                                onRefreshGroup();
                        }}
                    />
                </div>
            }
            {data.filter.frequency === 2 &&
                <RangePicker
                    picker="month"
                    allowClear={false}
                    suffixIcon={null}
                    maxDate={dayjs()}
                    format={"MM/YYYY"}
                    value={[dayjs(data.filter.start_date, "YYYY-MM-DD"), dayjs(data.filter.end_date, "YYYY-MM-DD")]}
                    onChange={(value, dateStrings) => {
                        data.filter.start_date = moment(dateStrings[0], "MM-YYYY").startOf("month").format('YYYY-MM-DD');
                        data.filter.end_date = moment(dateStrings[1], "MM-YYYY").endOf("month").format('YYYY-MM-DD');
                        if (type === "personal")
                            onRefreshPersonal();
                        else
                            onRefreshGroup();
                    }}
                />
            }
            {data.filter.frequency === 3 &&
                <RangePicker
                    picker="quarter"
                    allowClear={false}
                    suffixIcon={null}
                    maxDate={dayjs()}
                    format="[Q]Q-YYYY"
                    value={[dayjs(data.filter.start_date, "YYYY-MM-DD"), dayjs(data.filter.end_date, "YYYY-MM-DD")]}
                    onChange={(value, dateStrings) => {
                        data.filter.start_date = moment(dateStrings[0], "[Q]Q-YYYY").startOf("quarter").format('YYYY-MM-DD');
                        data.filter.end_date = moment(dateStrings[1], "[Q]Q-YYYY").endOf("quarter").format('YYYY-MM-DD');
                        if (type === "personal")
                            onRefreshPersonal();
                        else
                            onRefreshGroup();
                    }}
                />
            }
            {data.filter.frequency === 4 &&
                <RangePicker
                    picker="year"
                    allowClear={false}
                    suffixIcon={null}
                    maxDate={dayjs()}
                    format="YYYY"
                    value={[dayjs(data.filter.start_date, "YYYY-MM-DD"), dayjs(data.filter.end_date, "YYYY-MM-DD")]}
                    onChange={(value, dateStrings) => {
                        data.filter.start_date = moment(dateStrings[0], "YYYY").startOf("year").format('YYYY-MM-DD');
                        data.filter.end_date = moment(dateStrings[1], "YYYY").endOf("year").format('YYYY-MM-DD');
                        if (type === "personal")
                            onRefreshPersonal();
                        else
                            onRefreshGroup();
                    }}
                />
            }
        </div>
    </div >
});