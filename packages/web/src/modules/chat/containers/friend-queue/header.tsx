import { FRIEND_QUEUE_STATE } from 'core-model';
import { FriendQueueContextType } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { DatePickerCustom, IconBase } from 'web-components';
interface IProps {
    context: any;
}

export const FriendQueueHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('friend-queue');
    const { filter, onRefresh, ddataaSumaries } = useContext(props.context) as FriendQueueContextType;


    const mappingData = useMemo(() => {
        const dataQuantity = [
            {
                id: [FRIEND_QUEUE_STATE.NEW],
                label: t('requested'),
                icon: "send-outline",
                quantity: 0
            },
            {
                id: [FRIEND_QUEUE_STATE.INPROGESS],
                label: t('in_queue'),
                icon: "clock-outline",
                quantity: 0
            },
            {
                id: [FRIEND_QUEUE_STATE.SUCCESS],
                label: t('i_do'),
                icon: "done-outline",
                quantity: 0
            },
            {
                id: [FRIEND_QUEUE_STATE.IS_REJECT],
                label: t('reject'),
                icon: "clock-outline",
                quantity: 0
            },
            {
                id: [
                    FRIEND_QUEUE_STATE.ERROR,
                    FRIEND_QUEUE_STATE.IS_NO_ACCEPT_AND_NAVIGATION,
                    FRIEND_QUEUE_STATE.TARGET_INVALID
                ],
                label: t('warning'),
                icon: "warning",
                quantity: 0
            },
            {
                id: [FRIEND_QUEUE_STATE.CANCEL],
                label: t('cancel'),
                icon: "close-outline",
                quantity: 0
            },
        ]
        if (ddataaSumaries && ddataaSumaries.length > 0) {
            dataQuantity.forEach(item => {
                item.quantity = ddataaSumaries.filter(sumary => item.id.includes(sumary.state)).reduce((sum, current) => sum + current.count, 0);
            })
        }

        return dataQuantity;
    }, [ddataaSumaries])

    return (
        <div className=' w-full'>
            <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('header')}</span>
                <div className='flex flex-row space-x-4 items-center'>
                    <div>{t("")}</div>
                    <DatePickerCustom
                        onChange={(start, end) => {
                            filter.types[0].start = start.format('DD-MM-YYYY');
                            filter.types[0].end = end.format('DD-MM-YYYY');
                            onRefresh();
                        }}
                        startDate={moment(filter.types[0].start, 'DD-MM-YYYY')}
                        endDate={moment(filter.types[0].end, 'DD-MM-YYYY')}
                    />
                </div>
            </div>
            <div className=' w-full p-4  gap-x-4 grid grid-cols-6'>
                {mappingData?.map(item =>
                    <div key={Math.random()} className=' rounded items-center px-10 py-2.5 border flex flex-col'>
                        <IconBase icon={item.icon} size={28} />
                        <span>{item.label}</span>
                        <span className=' text-blue-600 font-medium'>{item.quantity}</span>
                    </div>
                )}
            </div>
        </div>
    );
});
