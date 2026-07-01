import { mdiCircleSmall } from '@mdi/js';
import { Icon } from '@mdi/react';
import { useCreateMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { DatePickerAnt, IconBase, TimePickerAnt } from 'web-components';
interface IProps {
}
export const RepeatYearly = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { data } = useCreateMeetupContext();

    useEffect(() => {
        data!.repeatYear = [{
            date: moment(),
            startTime: moment().startOf('day'),
            endTime: moment().endOf('day')
        }]
    }, [])

    const onAddItem = () => {
        data!.repeatYear = [...data!.repeatYear || [], {
            date: moment(),
            startTime: moment().startOf('day'),
            endTime: moment().endOf('day')
        }]
    }

    const onRemoveItem = (item: any) => {
        data!.repeatYear = data?.repeatYear?.filter((x) => x !== item)
    }

    const renderItemDate = (item, i) => {

        return <div key={i} className='flex flex-row items-center justify-between  w-full'>
            <div className='flex flex-row space-x-2 items-center group relative'>
                <Icon path={mdiCircleSmall} size={"16px"} />
                <DatePickerAnt
                    picker={"date"}
                    format={"DD/MM"}
                    onChange={(value: any) => {
                        item!.date = moment(value);
                    }}
                    minimumDate={moment().add(-1, 'day')}
                    value={item!.date}
                    className='px-1.5 rounded-none w-[50px] py-0 bg-transparent'
                // inputRender={renderCustomValueDisplay}
                />
                <span className='text-black'>{t("from")}:</span>
                <TimePickerAnt
                    format={"HH:mm"}
                    onChange={(value: any) => {
                        item!.startTime = moment(value);
                        if (item!.startTime > item!.endTime) {
                            item!.endTime = moment(value).add(1, 'hour');
                        }
                    }}
                    minuteStep={15}
                    value={moment(item!.startTime)}
                    placeholder={t('time')!}
                    className='px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                // inputRender={renderCustomValueDisplay}
                />
                <span className='text-black'>{t("to")}:</span>
                <TimePickerAnt
                    format={"HH:mm"}
                    minuteStep={15}
                    onChange={(value: any) => {
                        item!.endTime = moment(value);
                    }}
                    minimumDate={moment(item!.startTime)}
                    value={moment(item!.endTime)}
                    className='px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                />
            </div>
            <button
                onClick={() => onRemoveItem(item)}
                className='text-gray-500 hover:text-red-300'>
                <IconBase icon='delete-outline' size={16} color={"currentColor"} />
            </button>
        </div>
    }

    return (
        <div className='pl-5 flex flex-col space-y-2 w-full'>
            {data?.repeatYear?.map((item, i) =>
                renderItemDate(item, i)
            )}
            <button onClick={onAddItem}
                className='w-[60px] flex flex-row space-x-2 items-center'>
                <IconBase icon='add-outline' size={12} color={Colors.blue[400]} />
                <span className='text-blue-400 underline'>{t("add")}</span>
            </button>
        </div>
    );
});
