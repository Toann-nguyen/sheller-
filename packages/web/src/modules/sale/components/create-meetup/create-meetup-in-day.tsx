import { useCreateMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { DatePickerAnt, IconBase, TimePickerAnt } from 'web-components';
interface IProps {
}
export const CreateMeetupInDay = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { data } = useCreateMeetupContext()

    const renderCustomValueDisplay = (originPanel) => {
        return <div {...originPanel} className='border-none py-1'>{originPanel.value}</div>
    };

    const minTime = moment(data!.startTime);

    // Function to disable hours, minutes, and seconds before the minimum time
    const disabledHours = () => {
        const hours: any = [];
        for (let i = 0; i < 24; i++) {
            if (i < minTime.hours()) {
                hours.push(i);
            }
        }
        return hours;
    };

    const disabledMinutes = (selectedHour) => {
        if (selectedHour === minTime.hours()) {
            const minutes: any = [];
            for (let i = 0; i < 60; i++) {
                if (i < minTime.minutes()) {
                    minutes.push(i);
                }
            }
            return minutes;
        }
        return [];
    };

    return (
        <div className='flex flex-row space-x-2 mt-2 group'>
            <div className='flex flex-row space-x-2 items-center'>
                <IconBase icon='detail-3' size={14} color={Colors.gray[900]} />
                <DatePickerAnt
                    picker={"date"}
                    format={"DD/MM/YYYY"}
                    onChange={(value) => {
                        data!.startTime = moment(value).set({ hour: data!.startTime.hours(), minute: data!.startTime.minutes() });
                    }}
                    minimumDate={moment()}
                    value={data!.startTime}
                    className='px-0.5 rounded-none w-[80px] py-0 bg-transparent'
                // inputRender={renderCustomValueDisplay}
                />
            </div>
            <div className='w-6 justify-center items-center flex'>
                -
            </div>
            <div className='flex flex-row items-center space-x-2'>
                <span className='text-black'>{t("from")}:</span>
                <TimePickerAnt
                    format={"HH:mm"}
                    minuteStep={15}
                    onChange={(value) => {
                        data!.startTime = moment(value);
                        if (data!.endTime.isBefore(data!.startTime)) {
                            data!.endTime = moment(value).add(1, 'hour');
                        }
                    }}
                    value={moment(data!.startTime)}
                    placeholder={t('time')!}
                    needConfirm={false}
                    className='px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                />
                <span className='text-black'>{t("to")}:</span>
                <TimePickerAnt
                    format={"HH:mm"}
                    minuteStep={15}
                    onChange={(value) => {
                        data!.endTime = moment(value);
                        if (data!.endTime.isBefore(data!.startTime)) {
                            data!.startTime = moment(value).subtract(1, 'hour');
                        }
                    }}
                    minimumDate={moment(data!.startTime)}
                    needConfirm={false}
                    value={moment(data!.endTime)}
                    className='px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                />
            </div>
        </div>
    );
});
