import { useCallingReportContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerCustom, IconBase } from "web-components";


export const CallingReportHeader = observer(() => {
    const { data, onRefresh } = useCallingReportContext()
    const { t, } = useTranslation("report", { keyPrefix: "calling" });

    return <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
        <span className='text-llg text-black font-medium'>{t('header')}</span>
        <div className='flex flex-row space-x-4 items-center'>
            <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase icon='detail-3' size={'16px'} />
                    <span className='text-md font-normal'>{t('time')}</span>
                </div>
                <DatePickerCustom
                    onChange={(start, end) => {
                        data.filter.start_date = moment(start).format('YYYY-MM-DD')
                        data.filter.end_date = moment(end).format('YYYY-MM-DD')
                        onRefresh()
                    }}
                    startDate={moment(data.filter.start_date, 'YYYY-MM-DD')}
                    endDate={moment(data.filter.end_date, 'YYYY-MM-DD')}
                />
            </div>

        </div>
    </div>
})