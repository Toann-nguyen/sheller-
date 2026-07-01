import { StatusChat } from 'core-assets';
import { FriendQueueModel } from 'core-model';
import { FriendQueueContext, FriendQueueContextType, FriendQueueProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { FriendQueueFilterDefaultContainer } from '../containers/friend-queue/filter-default';
import { FriendQueueHeaderContainer } from '../containers/friend-queue/header';
import { HeaderTitle } from '../containers/friend-queue/header-title';
import { ItemFriendQueue } from '../containers/friend-queue/item';

export const FriendQueueScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('friend-queue');
    const dataSort = [
        {
            key: '-' + StatusChat.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusChat.created_at,
            label: t('created_at_old') || ''
        },
    ];

    return (
        <FriendQueueProvider>
            <BaseList2<FriendQueueModel, FriendQueueContextType>
                // filter={<FriendQueueFilterContainer />}
                filterDefault={<FriendQueueFilterDefaultContainer />}
                header={<FriendQueueHeaderContainer context={FriendQueueContext} />}
                renderItem={(item, index) => <ItemFriendQueue key={index} item={item} context={FriendQueueContext} />}
                context={FriendQueueContext}
                label={t('add_friend') || ''}
                dataSort={dataSort}
                renderTitle={<HeaderTitle />}
            />
        </FriendQueueProvider>
    )
})


