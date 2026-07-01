import { StatusSortContact } from 'core-assets';
import { ContactModel } from 'core-model';
import { ContactDynamicFilterProvider, ContactsContext, ContactsContextType, ContactsProvider, ImportContactProvider, SendEmailProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseList } from 'web-container';
import { ItemContact } from '../components/item-contact';
import { CareContactLayoutContainerV2 } from '../containers/care-contact/care-contact-layout-container-V2';
import { ContactFilterContainerV2 } from '../containers/contact-filter-version2';
import { ContactHeaderContainer } from '../containers/contact-header';
import { CreateContactContainer } from '../containers/create-import-contact/create-contact';
import { ImportContactContainer } from '../containers/create-import-contact/import-contact';
import { ContactAdvanceHeader } from '../containers/custom-filter-contact/contact-advance-filter';
import { CustomContactFilerToolBar } from '../containers/custom-filter-contact/contact-custom-toolbar';
import { ContactFilterDefault } from '../containers/custom-filter-contact/contact-filter-default';
import { ModalSettingView } from '../containers/modal-setting-view/modal-setting-view';
import { SendEmailContainer } from '../containers/send-email/send-email';

export const ContactsScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'sort' });


    return (
        <ContactsProvider>
            <Contacts />
        </ContactsProvider>
    );
});


const Contacts = observer(() => {
    const { openEmail, setIsOpenEmail } = useContext(ContactsContext) as ContactsContextType;
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'sort' });
    const dataSort = [
        {
            key: '-' + StatusSortContact.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortContact.created_at,
            label: t('created_at_old') || ''
        },
        {
            key: '-' + StatusSortContact.imported_at,
            label: t('imported_at_new') || ''
        },
        {
            key: '+' + StatusSortContact.imported_at,
            label: t('imported_at_old') || ''
        }
    ];
    return (
        <div className=' relative w-full flex flex-col'>
            <ContactDynamicFilterProvider>
                <BaseList<ContactModel, ContactsContextType>
                    filter={
                        <ContactFilterContainerV2 />
                    }
                    advanceHeader={<ContactAdvanceHeader context={ContactsContext} dataSort={dataSort} />}
                    filterDefault={<ContactFilterDefault />}
                    header={<ContactHeaderContainer context={ContactsContext} />}
                    create={<CreateContactContainer context={ContactsContext} />}
                    import={
                        <ImportContactProvider>
                            <ImportContactContainer context={ContactsContext} />
                        </ImportContactProvider>
                    }
                    filterToobarCustom={<CustomContactFilerToolBar
                        label={t('contacts') || ''}
                        context={ContactsContext}
                    />}
                    renderItem={(item, index) => <ItemContact key={index} item={item} context={ContactsContext} />}
                    context={ContactsContext}
                    popupSetting={<ModalSettingView context={ContactsContext} />}
                    rightContent={<CareContactLayoutContainerV2 context={ContactsContext} />}
                />
            </ContactDynamicFilterProvider>

            {openEmail &&
                <SendEmailProvider>
                    <SendEmailContainer />
                </SendEmailProvider>
            }
        </div>
    )
})