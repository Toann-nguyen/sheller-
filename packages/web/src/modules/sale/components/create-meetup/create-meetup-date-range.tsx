import { Dropdown } from 'antd';
import { RepeatTypeMeetup } from 'core-model';
import { useCreateMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { CheckBox, DatePickerAnt, IconBase } from 'web-components';
import { RepeatDaily } from './repeat-daily';
import { RepeatMonthly } from './repeat-monthly';
import { RepeatWeekly } from './repeat-weekly';
import { RepeatYearly } from './repeat-yearly';
interface IProps {
}
export const CreateMeetupDateRange = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { data } = useCreateMeetupContext()

    const renderCustomValueDisplay = (originPanel) => {
        return <div {...originPanel} className='text-gray-900 py-1'>{originPanel.value}</div>
    };

    let itemsRepeat = [
        {
            key: RepeatTypeMeetup.Daily,
            label: t("daily"),
            style: { borderRadius: 0 },
            disabled: false,
        },
        {
            key: RepeatTypeMeetup.Weekly,
            label: t("weekly"),
            style: { borderRadius: 0 },
            disabled: false,
        },
        {
            key: RepeatTypeMeetup.Monthly,
            label: t("monthly"),
            style: { borderRadius: 0 },
            disabled: false,
        },
        {
            key: RepeatTypeMeetup.Yearly,
            label: t("yearly"),
            style: { borderRadius: 0 },
            disabled: false,
        }
    ]

    const numberOfDays = moment(data?.endTime.format('YYYY-MM-DD')).diff(moment(data?.startTime.format('YYYY-MM-DD')).startOf('date'), 'days') + 1;
    itemsRepeat.map((temp, index) => {
        if (numberOfDays && numberOfDays < 7 && index > 0) {
            temp.disabled = true;
        }
        if (numberOfDays && numberOfDays >= 7 && numberOfDays < 28 && index > 1) {
            temp.disabled = true;
        }
        if (numberOfDays && numberOfDays >= 28 && numberOfDays < 365 && index > 2) {
            temp.disabled = true;
        }
        return temp;
    })

    return (
        <div>
            <div className='group flex flex-row space-x-2 mt-2 items-center'>
                <div className='flex flex-row space-x-2 items-center'>
                    <IconBase icon='detail-3' size={14} color={Colors.gray[900]} />
                    <span className='text-black'>{t("from")}:</span>
                    <DatePickerAnt
                        picker={"date"}
                        format={"DD/MM/YYYY"}
                        onChange={(value) => {
                            console.log(value?.toISOString());
                            data!.startTime = moment(value);
                            if (data!.startTime > data!.endTime) {
                                data!.endTime = moment(value).add(1, "day");
                            }
                        }}
                        minimumDate={moment()}
                        value={data!.startTime}
                        className='px-0.5 rounded-none w-[90px] py-0 bg-transparent'
                    />
                </div>
                <span className='text-black'>{t("to")}:</span>
                <DatePickerAnt
                    picker={"date"}
                    format={"DD/MM/YYYY"}
                    onChange={(value) => {
                        console.log(value?.toISOString());
                        data!.endTime = moment(value);
                    }}
                    minimumDate={moment(data!.startTime)}
                    value={data!.endTime}
                    className='px-0.5 rounded-none w-[90px] py-0 bg-transparent'
                />
            </div>
            <div className=' flex flex-row pb-3 space-x-6'>
                <div className='flex flex-col w-full'>
                    <div className='flex flex-row items-center h-10 flex-none ml-[-7px]'>
                        <CheckBox label={t("repert")!} size='xs'
                            onChange={() => {
                                data!.isRepeat = !data!.isRepeat;
                                if (data!.isRepeat) {
                                    data!.repeatType = RepeatTypeMeetup.Daily;
                                } else {
                                    data!.repeatType = RepeatTypeMeetup.None;
                                }
                            }}
                            checked={data!.isRepeat}
                            primary
                        />
                        <span className='mr-3'>:</span>
                        {data?.isRepeat &&
                            <Dropdown
                                trigger={['click']}
                                menu={{
                                    items: itemsRepeat,
                                    style: { padding: 0, borderRadius: 0 },
                                    selectedKeys: [String(data!.repeatType)],
                                    onClick: (item) => {
                                        data!.repeatType = Number(item.key);
                                    }
                                }}
                            >
                                <button className='border-b border-gray-50 mt-1 hover:border-blue-400 space-x-2 flex flex-row items-center'>
                                    <span>{itemsRepeat.find(x => x.key === data?.repeatType)?.label}</span>
                                    <IconBase icon='arrowdown' size={14} color={Colors.gray[900]} />
                                </button>
                            </Dropdown>
                        }
                    </div>
                    {data?.isRepeat && data?.repeatType == RepeatTypeMeetup.Daily &&
                        <RepeatDaily />
                    }
                    {data?.isRepeat && data?.repeatType == RepeatTypeMeetup.Weekly &&
                        <RepeatWeekly />
                    }
                    {data?.isRepeat && data?.repeatType == RepeatTypeMeetup.Monthly &&
                        <RepeatMonthly />
                    }
                    {data?.isRepeat && data?.repeatType == RepeatTypeMeetup.Yearly &&
                        <RepeatYearly />
                    }

                </div>
            </div>
        </div>
    );
});
