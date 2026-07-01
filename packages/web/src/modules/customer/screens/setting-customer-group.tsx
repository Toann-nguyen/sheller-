
import { StatusAdvance } from 'core-assets';
import { ManageCustomerGroupModel } from 'core-model';
import { CreateCustomerGroupProvider, ManageCustomerGroupContext, ManageCustomerGroupContextType, MangeCustomerGroupContextProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { CustomerGroupItem } from '../components/manage-customer-group/customer-group-item';
import { ManageCustomerGroupFilterDefualt } from '../components/manage-customer-group/manage-customer-group-filter-default';
import { CreateNewCustomerGroup } from '../containers/manage-customer-group/create-new-customer-group';
import { ManageCustomerGroupHeader } from '../containers/manage-customer-group/manage-customer-group-header';

export const SettingCustomerGroup = observer(() => {
    const [t, i18n, ready] = useTranslation('customer', { keyPrefix: "manage_customer_group" });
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
        <MangeCustomerGroupContextProvider>
            <CreateCustomerGroupProvider>
                <BaseList2<ManageCustomerGroupModel, ManageCustomerGroupContextType>
                    filterDefault={<ManageCustomerGroupFilterDefualt context={ManageCustomerGroupContext} />}
                    header={<ManageCustomerGroupHeader context={ManageCustomerGroupContext} />}
                    create={
                        <CreateNewCustomerGroup context={ManageCustomerGroupContext} />
                    }
                    renderItem={(item, index) => <CustomerGroupItem item={item} key={index} context={ManageCustomerGroupContext} />}
                    context={ManageCustomerGroupContext}
                    label={t('customer_group') || ''}
                    dataSort={dataSort}
                />
            </CreateCustomerGroupProvider>
        </MangeCustomerGroupContextProvider>

    )
});
