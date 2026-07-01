import { CustomerModel } from 'core-model';
import { CustomerContext, CustomerContextType, CustomerProvider, useDashboardSaleContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemCustomerDashboard } from 'src/modules/dashboard/components/dashboard-sale/item-customer-dashboard';
export const ListCustomer = observer(() => {
    return (
        <CustomerProvider>
            <Customer />
        </CustomerProvider>
    );
});


const Customer = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'sort' });
    const contextManager = useDashboardSaleContext();
    const { filter, onRefresh, setFilter } = useContext(CustomerContext) as CustomerContextType;
    useEffect(() => {
        if (contextManager.data.levelPotentialsCustomer.length === 0) return;
        filter.level_ids = contextManager.data.levelPotentialsCustomer.join(',');
        filter.types[0].start = moment(contextManager.data.filter?.timeDate.start).format('YYYY-MM-DD');
        filter.types[0].end = moment(contextManager.data.filter?.timeDate.end).format('YYYY-MM-DD');
        onRefresh();
    }, [contextManager.data.filter?.timeDate.start, contextManager.data.filter?.timeDate.end, contextManager.data.levelPotentialsCustomer])
    return (
        <BaseList2<CustomerModel, CustomerContextType>
            renderItem={(item, index) => <ItemCustomerDashboard key={index} item={item} />}
            context={CustomerContext}
            label={t('contacts') || ''}
        />
    )
})