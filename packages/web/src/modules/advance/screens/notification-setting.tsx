
import { NotificationSettingProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { FilterNotificationActions } from '../containers/notification-setting/filter';
import { NotifcationSettingHeader } from '../containers/notification-setting/header';
import { ListSettingNotifyCategories } from '../containers/notification-setting/list-setting-notify-categories';

export const NotificationSettingScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_setting" });

    return (
        <NotificationSettingProvider>
            <div className='w-full h-full flex flex-col'>
                <NotifcationSettingHeader />
                <FilterNotificationActions />
                <ListSettingNotifyCategories />
            </div>
        </NotificationSettingProvider>

    )
});
