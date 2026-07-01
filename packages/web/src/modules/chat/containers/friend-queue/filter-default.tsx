import classNames from 'classnames';
import { FRIEND_QUEUE_STATE } from 'core-model';
import { FriendQueueContext, FriendQueueContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
export const FriendQueueFilterDefaultContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('friend-queue');
    const { filter, onRefresh, setFilter } = useContext(FriendQueueContext) as FriendQueueContextType;

    const dataFilter = [
        {
            id: FRIEND_QUEUE_STATE.NEW,
            label: t('send') || ''
        },
        {
            id: FRIEND_QUEUE_STATE.INPROGESS,
            label: t('in_queue') || ''
        },
        {
            id: FRIEND_QUEUE_STATE.SUCCESS,
            label: t('i_do') || ''
        },
        {
            id: FRIEND_QUEUE_STATE.IS_REJECT,
            label: t('reject') || ''
        },
        {
            id: FRIEND_QUEUE_STATE.ERROR,
            label: t('warning') || ''
        },
        {
            id: FRIEND_QUEUE_STATE.CANCEL,
            label: t('cancel') || ''
        },

    ];
    const toggleItem = (itemId) => {
        const itemIndex = filter.state!.indexOf(itemId);
        if (itemIndex === -1) {
            filter.state = ([...filter.state!, itemId]);
        } else {
            const updatedItems = [...filter.state!];
            updatedItems.splice(itemIndex, 1);
            filter.state = (updatedItems);
        }
    };
    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='space-x-2 flex flex-row'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter.state!.includes(item.id) },
                                { 'bg-blue-50 ': filter.state!.includes(item.id) }
                            )}
                            onClick={() => {
                                toggleItem(item.id);
                                onRefresh();
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter.state!.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter.state!.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
});
