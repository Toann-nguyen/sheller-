
import { StatusAdvance } from 'core-assets';
import { ManageMessagTemplateModel } from 'core-model';
import { CreateMessagTemplateProvider, ManageMessagTemplateContext, ManageMessagTemplateContextProvider, ManageMessagTemplateContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { MessagTemplateItem } from '../components/manage_message_template/message-template-item';
import { CreateNewMessagTemplate } from '../containers/manage_message_templdate/create-new-message-tempalate';
import { ManageMessagTemplateHeader } from '../containers/manage_message_templdate/manage-message-template-header';

export const ManageMessagTemplateScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "manage_message_template" });
    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('created_at_old') || ''
        }
    ];
    return (
        <ManageMessagTemplateContextProvider>
            <CreateMessagTemplateProvider>
                <BaseList2<ManageMessagTemplateModel, ManageMessagTemplateContextType>
                    // filterDefault={<ManageTaxFilterDefualt context={ManageTaxContext} />}
                    header={<ManageMessagTemplateHeader context={ManageMessagTemplateContext} />}
                    create={
                        <CreateNewMessagTemplate context={ManageMessagTemplateContext} />
                    }
                    renderItem={(item, index) => <MessagTemplateItem item={item} key={index} context={ManageMessagTemplateContext} />}
                    context={ManageMessagTemplateContext}
                    label={t('message_template') || ''}
                    dataSort={dataSort}
                />
            </CreateMessagTemplateProvider>
        </ManageMessagTemplateContextProvider>

    )
});
