import { useCreateMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase, TimePickerAnt } from 'web-components';
interface IProps {
}
export const RepeatDaily = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { data } = useCreateMeetupContext();

    const renderCustomValueDisplay = (originPanel) => {
        return <div {...originPanel} className='text-gray-900 py-1'>{originPanel.value}</div>
    };

    const minTime = moment(data!.repeatDay!.startTime);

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
        <div className='pl-6'>
            <div className='flex flex-row group space-x-2 items-center'>
                <IconBase icon='clock-outline' size={14} color={Colors.gray[900]} />
                <span className='text-black'>{t("from")}:</span>
                <div>
                    <TimePickerAnt
                        format={"HH:mm"}
                        onChange={(value) => {
                            data!.repeatDay!.startTime = moment(value);
                            if (data!.repeatDay!.endTime.isBefore(data!.repeatDay!.startTime)) {
                                data!.repeatDay!.endTime = moment(value).add(1, 'hour');
                            }
                        }}
                        minuteStep={15}
                        value={moment(data!.repeatDay!.startTime)}
                        placeholder={t('time')!}
                        className=' px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                    />
                </div>
                <span className='text-black'>{t("to")}:</span>
                <div>
                    <TimePickerAnt
                        format={"HH:mm"}
                        minuteStep={15}
                        onChange={(value: any) => {
                            data!.repeatDay!.endTime = moment(value);
                            if (data!.repeatDay!.startTime.isAfter(data!.repeatDay!.endTime)) {
                                data!.repeatDay!.startTime = moment(value).subtract(1, 'hour');
                            }
                        }}
                        value={moment(data!.repeatDay!.endTime)}
                        className=' px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                    />
                </div>
            </div>
        </div>
    );
});
