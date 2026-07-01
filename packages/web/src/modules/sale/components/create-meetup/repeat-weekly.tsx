import { RepeatWeek } from 'core-model';
import { useCreateMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { CheckBox, TimePickerAnt } from 'web-components';
interface IProps {
}
export const RepeatWeekly = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { data } = useCreateMeetupContext();

    const renderCustomValueDisplay = (originPanel) => {
        return <div {...originPanel} className='text-blue-400 py-1'>{originPanel.value}</div>
    };

    const dataTime = [
        {
            id: RepeatWeek.Monday,
            label: t("mon")
        },
        {
            id: RepeatWeek.Tuesday,
            label: t("tue")
        },
        {
            id: RepeatWeek.Wednesday,
            label: t("wed")
        },
        {
            id: RepeatWeek.Thursday,
            label: t("thu")
        },
        {
            id: RepeatWeek.Friday,
            label: t("fri")
        },
        {
            id: RepeatWeek.Saturday,
            label: t("sat")
        },
        {
            id: RepeatWeek.Sunday,
            label: t("sun")
        },
    ]

    const onSelectCheckbox = (obj, value) => {
        if (data?.repeatWeeks?.find(x => x.dayInWeek === value)) {
            data!.repeatWeeks = data!.repeatWeeks.filter((x) => x.dayInWeek !== value)
        } else {
            data!.repeatWeeks = [...data?.repeatWeeks || [],
            {
                dayInWeek: obj.id,
                startTime: moment(data!.startTime),
                endTime: moment(data!.endTime),
            }]
        }
    }

    const renderTimeInDay = (obj) => {
        let day = data?.repeatWeeks?.find(x => x.dayInWeek === obj.id);

        return <div className='flex flex-row space-x-2 group items-center'>
            <span className='text-black'>{t("from")}:</span>
            <TimePickerAnt
                format={"HH:mm"}
                minuteStep={15}
                onChange={(value: any) => {
                    day!.startTime = moment(value);
                    if (day!.endTime.isBefore(day!.startTime)) {
                        day!.endTime = moment(value).add(1, 'hour');
                    }
                }}
                value={moment(day!.startTime)}
                placeholder={t('time')!}
                className=' px-0.5 rounded-none w-[45px] py-0 bg-transparent'
            />
            <span className='text-black'>{t("to")}:</span>
            <TimePickerAnt
                format={"HH:mm"}
                minuteStep={15}
                onChange={(value) => {
                    day!.endTime = moment(value);
                }}
                minimumDate={moment(day!.startTime)}
                value={moment(day!.endTime)}
                className='px-0.5 rounded-none w-[45px] py-0 bg-transparent'
            />
        </div>
    }

    return (
        <div className='pl-6'>
            {dataTime.map((obj, index) =>
                <div key={index} className='flex flex-row space-x-2 items-center'>
                    <div className='w-[90px]'>
                        <CheckBox size='xs'
                            primary
                            label={obj.label}
                            checked={data?.repeatWeeks?.find(x => x.dayInWeek === obj.id) ? true : false}
                            onChange={() => {
                                onSelectCheckbox(obj, obj.id)
                            }}
                        />
                    </div>
                    {data?.repeatWeeks?.find(x => x.dayInWeek === obj.id) &&
                        renderTimeInDay(obj)
                    }
                </div>
            )}
        </div >
    );
});
