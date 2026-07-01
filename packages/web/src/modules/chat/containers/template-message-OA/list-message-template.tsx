
import { StatusChat } from 'core-assets';
import { MESSAGE_TEMPLATE_STATUS, TemplateOaModel } from 'core-model';
import { MessageTemplateOAContext, MessageTemplateOAContextType, MessageTemplateOAProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { MessageItemOA } from '../../components/template-mesage-OA/message-item-oa';

interface Iprop {
    type: MESSAGE_TEMPLATE_STATUS
}

export const ListMessageTemplateOAChat = observer(({ type }: Iprop) => {
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: 'template_message_OA' });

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
        <MessageTemplateOAProvider type={type}>
            <BaseList2<TemplateOaModel, MessageTemplateOAContextType>
                context={MessageTemplateOAContext}
                renderItem={(item, index) => <MessageItemOA key={index} item={item} />}
                label={t('template_message_OA') || ''}
                dataSort={dataSort}
            />
        </MessageTemplateOAProvider>

    )
});