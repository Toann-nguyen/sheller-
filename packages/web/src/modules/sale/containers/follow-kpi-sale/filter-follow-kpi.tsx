
import { DatePicker } from 'antd';
import { useFollowKPISaleContext, useManagementFollowKPISaleContext } from 'core-modules';
import dayjs from 'dayjs';
import { observer } from "mobx-react";
import moment from 'moment';
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, WeekPicker } from "web-components";
const { RangePicker } = DatePicker;
interface IProp {
    type: "group" | "personal";
    frequency: number;
}
export const FilterFollowKPISale = observer(({ type, frequency }: IProp) => {
    const [t] = useTranslation("report-kpi-sale");
    const { data } = useFollowKPISaleContext();
    const { onRefresh } = useManagementFollowKPISaleContext()

    let date = data.filter.types.find(item => item.frequency === frequency);

    return <div className="flex flex-col">
        <div className="p-3 border-b">
            <div className="flex flex-row border rounded-md h-9 items-center px-2 w-[400px] space-x-2">
                <IconBase icon="search-outline" size={16} color={Colors.gray[700]} />
                <input className="focus:outline-none w-full"
                    placeholder={t('search')!}
                />
            </div>
        </div>
        <div className='px-3 h-10 border-b flex flex-row items-center space-x-2'>
            <div className='flex flex-row items-center space-x-1'>
                <IconBase icon="detail-3" size={16} color={Colors.gray[500]} />
                <span className='text-gray-500 font-medium'>{t("time")}:</span>
            </div>
            {frequency === 1 &&
                <div className='flex flex-row items-center space-x-2'>
                    <span className='text-gray-500'>{t("from")}:</span>
                    <WeekPicker
                        className='text-gray-900 border-b'
                        value={moment(date?.start_date)}
                        onChange={(value) => {
                            let time = value.startOf('isoWeek').format('YYYY-MM-DD')
                            date!.start_date = time;
                            if (moment(date?.start_date).isAfter(moment(date?.end_date))) {
                                date!.end_date = moment(time).add(1, "weeks").format("YYYY-MM-DD");
                            }
                            onRefresh();
                        }}
                    />
                    <span className='text-gray-500'>{t("to").toLocaleLowerCase()}:</span>
                    <WeekPicker
                        className='text-gray-900 border-b'
                        value={moment(date?.end_date)}
                        onChange={(value) => {
                            let time = value.endOf('isoWeek').format('YYYY-MM-DD')
                            date!.end_date = time;
                            if (moment(date?.end_date).isBefore(moment(date!.start_date))) {
                                date!.start_date = moment(time).add(-1, "weeks").format("YYYY-MM-DD");
                            }
                            onRefresh();
                        }}
                    />
                </div>
            }
            {date!.frequency === 2 &&
                <RangePicker
                    picker="month"
                    allowClear={false}
                    suffixIcon={null}
                    maxDate={dayjs()}
                    format={"MM/YYYY"}
                    value={[dayjs(date!.start_date, "YYYY-MM-DD"), dayjs(date!.end_date, "YYYY-MM-DD")]}
                    onChange={(value, dateStrings) => {
                        date!.start_date = moment(dateStrings[0], "MM-YYYY").startOf("month").format('YYYY-MM-DD');
                        date!.end_date = moment(dateStrings[1], "MM-YYYY").endOf("month").format('YYYY-MM-DD');
                        onRefresh();
                    }}
                />
            }
            {date!.frequency === 3 &&
                <RangePicker
                    picker="quarter"
                    allowClear={false}
                    suffixIcon={null}
                    maxDate={dayjs()}
                    format="[Q]Q-YYYY"
                    value={[dayjs(date!.start_date, "YYYY-MM-DD"), dayjs(date!.end_date, "YYYY-MM-DD")]}
                    onChange={(value, dateStrings) => {
                        date!.start_date = moment(dateStrings[0], "[Q]Q-YYYY").startOf("quarter").format('YYYY-MM-DD');
                        date!.end_date = moment(dateStrings[1], "[Q]Q-YYYY").endOf("quarter").format('YYYY-MM-DD');
                        onRefresh();
                    }}
                />
            }
            {date!.frequency === 4 &&
                <RangePicker
                    picker="year"
                    allowClear={false}
                    suffixIcon={null}
                    maxDate={dayjs()}
                    format="YYYY"
                    value={[dayjs(date!.start_date, "YYYY-MM-DD"), dayjs(date!.end_date, "YYYY-MM-DD")]}
                    onChange={(value, dateStrings) => {
                        date!.start_date = moment(dateStrings[0], "YYYY").startOf("year").format('YYYY-MM-DD');
                        date!.end_date = moment(dateStrings[1], "YYYY").endOf("year").format('YYYY-MM-DD');
                        onRefresh();
                    }}
                />
            }
        </div>
    </div >
});