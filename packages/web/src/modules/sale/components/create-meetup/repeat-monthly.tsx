import { mdiCircleSmall } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Dropdown } from 'antd';
import { useCreateMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase, TimePickerAnt } from 'web-components';
interface IProps {
}
export const RepeatMonthly = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { data } = useCreateMeetupContext();

    useEffect(() => {
        data!.repeatMonth = [{
            dayInMonth: 1,
            startTime: moment().startOf('day'),
            endTime: moment().endOf('day')
        }]
    }, [])

    const onAddItem = () => {
        data!.repeatMonth = [...data!.repeatMonth || [], {
            dayInMonth: 1,
            startTime: moment().startOf('day'),
            endTime: moment().endOf('day')
        }]
    }

    const onRemoveItem = (item: any) => {
        data!.repeatMonth = data?.repeatMonth?.filter((x) => x !== item)
    }

    const dataDay = Array.from(Array(30).keys()).map((x) => {
        return {
            key: x + 1,
            label: t("day") + " " + (x + 1).toString(),
            style: { borderRadius: 0 },
        }
    })

    const renderItemDay = (item, i) => {
        return <div key={i} className='flex flex-row items-center justify-between  w-full'>
            <div className='flex flex-row space-x-2 items-center group relative'>
                <Icon path={mdiCircleSmall} size={"16px"} />
                <Dropdown
                    trigger={['click']}
                    menu={{
                        items: dataDay,
                        style: {
                            height: 150,
                            overflowY: 'scroll',
                            padding: 0,
                        },
                        selectedKeys: [item.dayInMonth.toString()],
                        onClick: (e) => { item.dayInMonth = Number(e.key) }
                    }}>
                    <button className='w-[60px] flex flex-row text-gray-900'>
                        <span className='group-hover:border-blue-400 border-gray-50 border-b'>{t("day")} {item.dayInMonth}</span>
                    </button>
                </Dropdown>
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
                // inputRender={renderCustomValueDisplay}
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
            {data?.repeatMonth?.map((item, i) =>
                renderItemDay(item, i)
            )}
            <button onClick={onAddItem}
                className='w-[60px] flex flex-row space-x-2 items-center'>
                <IconBase icon='add-outline' size={12} color={Colors.blue[400]} />
                <span className='text-blue-400 underline'>{t("add")}</span>
            </button>
        </div>
    );
});
