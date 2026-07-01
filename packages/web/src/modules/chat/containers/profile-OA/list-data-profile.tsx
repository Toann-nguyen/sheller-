
import { StatusChat } from 'core-assets';
import { PROFILE_STATUS, ProfileOaChatModel } from 'core-model';
import { ProfileOAContext, ProfileOAContextType, ProfileOAProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemProfileOA } from '../../components/profile-OA/profile-item';

interface Iprop {
    type: PROFILE_STATUS
}

export const ListProfileOAChat = observer(({ type }: Iprop) => {
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: 'profile_OA' });

    const dataSort = [
        {
            key: '-' + StatusChat.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusChat.created_at,
            label: t('created_at_old') || ''
        }
    ];
    return (
        <ProfileOAProvider type={type}>
            <BaseList2<ProfileOaChatModel, ProfileOAContextType>
                context={ProfileOAContext}
                renderItem={(item, index) => <ItemProfileOA key={index} item={item} />}
                label={t('profile') || ''}
                dataSort={dataSort}
            />
        </ProfileOAProvider>

    )
});