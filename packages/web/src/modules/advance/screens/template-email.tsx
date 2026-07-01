
import { StatusAdvance } from 'core-assets';
import { TemplateEmailModel } from 'core-model';
import { CreateTemplateEmailProvider, TemplateEmailContext, TemplateEmailContextProvider, TemplateEmailContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { CreateTemplateEmailContainer } from '../components/template-email/create';
import { TemplateEmailFilterDefault } from '../components/template-email/filter-default';
// import { TemplateEmailHeader } from '../components/template-email/header';
import { HeaderTemplateEmail } from '../components/template-email/header';
import { TemplateEmailItem } from '../components/template-email/item';


export const TemplateEmailScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('template-email');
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
        <TemplateEmailContextProvider>
            <BaseList2<TemplateEmailModel, TemplateEmailContextType>
                filterDefault={<TemplateEmailFilterDefault context={TemplateEmailContext} />}
                header={<HeaderTemplateEmail context={TemplateEmailContext} />}
                create={
                    <CreateTemplateEmailProvider context={TemplateEmailContext}>
                        <CreateTemplateEmailContainer context={TemplateEmailContext} />
                    </CreateTemplateEmailProvider>
                }
                renderItem={(item, index) => <TemplateEmailItem item={item} key={index} context={TemplateEmailContext} />}
                context={TemplateEmailContext}
                label={t('template_email') || ''}
                dataSort={dataSort}
            />
        </TemplateEmailContextProvider>

    )
});
