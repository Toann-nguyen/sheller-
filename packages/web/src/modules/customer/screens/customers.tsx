import { StatusSortContact } from 'core-assets';
import { CustomerModel } from 'core-model';
import { CustomerContext, CustomerContextType, CustomerDynamicFilterProvider, CustomerProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ModalSettingViewCustomer } from 'src/modules/customer/containers/modal-setting-view-customer/modal-setting-view-customer';
import { BaseList } from 'web-container';
import { CustomerHeaderContainer } from '../components/customers/customer-header';
import { ItemCustomerV2 } from '../components/customers/item-customer-v2';
import { CreateCustomerContainer } from '../containers/create-customer-container/create-customer-container';
import { CareCustomerLayoutContainer } from '../containers/customer-list/care-customer-layout-container';
import { CustomerAdvanceHeader } from '../containers/customer-list/custom-filter-customer/customer-advance-filter';
import { CustomCustomerFilerToolBar } from '../containers/customer-list/custom-filter-customer/customer-custom-toolbar';
import { CustomerFilterDefault } from '../containers/customer-list/custom-filter-customer/customer-filter-default';
import { CustomerFilterContainerV2 } from '../containers/customer-list/customer-filter-version2';

export const CustomersScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('customer', { keyPrefix: 'customer_list' });
    const [tSort] = useTranslation('customer', { keyPrefix: 'sort' });
    const dataSort = [
        {
            key: '-' + StatusSortContact.created_at,
            label: tSort('created_at_new') || ''
        },
        {
            key: '+' + StatusSortContact.created_at,
            label: tSort('created_at_old') || ''
        },
    ];

    return (
        <CustomerProvider>
            {/* <OWarehouseProvider> */}
            <CustomerDynamicFilterProvider>
                <BaseList<CustomerModel, CustomerContextType>
                    // filter={<CustomerFilterContainer />}
                    filter={
                        <CustomerFilterContainerV2 />
                    }
                    header={<CustomerHeaderContainer context={CustomerContext} />}
                    create={<CreateCustomerContainer context={CustomerContext} />}
                    advanceHeader={<CustomerAdvanceHeader context={CustomerContext} dataSort={dataSort} />}
                    filterDefault={<CustomerFilterDefault />}
                    renderItem={(item, index) => <ItemCustomerV2 key={index} item={item} context={CustomerContext} />}
                    context={CustomerContext}
                    rightContent={<CareCustomerLayoutContainer context={CustomerContext} />}
                    dataSort={dataSort}
                    filterToobarCustom={<CustomCustomerFilerToolBar
                        label={t('title') || ''}
                        context={CustomerContext}
                    />}
                    popupSetting={<ModalSettingViewCustomer context={CustomerContext} />}
                    label={t('title') || ''}
                />
            </CustomerDynamicFilterProvider>
            {/* </OWarehouseProvider> */}
        </CustomerProvider>
    );
});
