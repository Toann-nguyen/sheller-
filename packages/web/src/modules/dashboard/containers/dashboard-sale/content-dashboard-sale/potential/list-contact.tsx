import { ContactModel } from 'core-model';
import { ContactsContext, ContactsContextType, ContactsProvider, useDashboardSaleContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemContactDashboard } from 'src/modules/dashboard/components/dashboard-sale/item-contact-dashboard';
export const ListContact = observer(() => {
    return (
        <ContactsProvider>
            <Contacts />
        </ContactsProvider>
    );
});


const Contacts = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'sort' });
    const contextManager = useDashboardSaleContext();
    const { filter, onRefresh, setFilter } = useContext(ContactsContext) as ContactsContextType;
    useEffect(() => {
        if (contextManager.data.levelPotentialsCustomer.length === 0) return;
        filter.level_ids = contextManager.data.levelPotentialsLead.join(',');
        filter.types[0].start = moment(contextManager.data.filter?.timeDate.start).format('YYYY-MM-DD');
        filter.types[0].end = moment(contextManager.data.filter?.timeDate.end).format('YYYY-MM-DD');
        onRefresh();
    }, [contextManager.data.filter?.timeDate.start, contextManager.data.filter?.timeDate.end, contextManager.data.levelPotentialsLead])
    return (
        <BaseList2<ContactModel, ContactsContextType>
            renderItem={(item, index) => <ItemContactDashboard key={index} item={item} />}
            context={ContactsContext}
            label={t('contacts') || ''}
        />
    )
})