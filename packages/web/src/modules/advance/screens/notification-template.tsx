
import { StatusAdvance } from 'core-assets';
import { NotificationTemplateModel } from 'core-model';
import { CreateNotificationTemplateProvider, NotificationTemplateContext, NotificationTemplateContextType, NotificationTemplateProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemNotifyTemplate } from '../components/notification-template/item-notify-template';
import { CreateNotificationTemplateContainer } from '../containers/notification-template/create-notificattion-template';
import { FilterDefaultNotifyTemplate } from '../containers/notification-template/filter-default';
import { NotifyTemplateHeader } from '../containers/notification-template/notify-template-header';

export const NotigicationTemplateScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_template" });

    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('created_at_old') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('created_A_to_Z') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('created_Z_to_A') || ''
        }
    ];
    return (
        <NotificationTemplateProvider>
            <CreateNotificationTemplateProvider>
                <BaseList2<NotificationTemplateModel, NotificationTemplateContextType>
                    filterDefault={<FilterDefaultNotifyTemplate context={NotificationTemplateContext} />}
                    header={<NotifyTemplateHeader context={NotificationTemplateContext} />}
                    create={
                        <CreateNotificationTemplateContainer context={NotificationTemplateContext} />
                    }
                    renderItem={(item, index) => <ItemNotifyTemplate item={item} key={index} context={NotificationTemplateContext} />}
                    context={NotificationTemplateContext}
                    label={t('notification_template') || ''}
                    dataSort={dataSort}
                />
            </CreateNotificationTemplateProvider>
        </NotificationTemplateProvider>

    )
});
