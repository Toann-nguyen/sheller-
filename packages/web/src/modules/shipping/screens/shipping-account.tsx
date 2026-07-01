import { StatusSortShipping } from 'core-assets';
import { ShippingVendorAccountModel } from 'core-model';
import { CreateShippingAccountContextProvider, ShippingAccountContext, ShippingAccountContextType, ShippingAccountProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemShipping } from '../components/shipping-account/item-shipping';
import { CreateShippingAccountContainer } from '../containers/shipping-account/create-shipping-account';
import { ShippingFilterContainer } from '../containers/shipping-account/shipping-filter';
import { ShippingFilterDefaultContainer } from '../containers/shipping-account/shipping-filter-default';
import { ShippingHeaderContainer } from '../containers/shipping-account/shipping-header';

export const ShippingAccountScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping');
    const dataSort = [
        {
            key: '-' + StatusSortShipping.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortShipping.created_at,
            label: t('created_at_old') || ''
        },
    ];
    return (
        <ShippingAccountProvider>
            <CreateShippingAccountContextProvider>
                <BaseList2<ShippingVendorAccountModel, ShippingAccountContextType>
                    filter={<ShippingFilterContainer />}
                    filterDefault={<ShippingFilterDefaultContainer />}
                    header={<ShippingHeaderContainer context={ShippingAccountContext} />}
                    create={<CreateShippingAccountContainer context={ShippingAccountContext} />}
                    renderItem={(item, index) => <ItemShipping key={index} item={item} context={ShippingAccountContext} />}
                    context={ShippingAccountContext}
                    label={t('label_shipping') || ''}
                    dataSort={dataSort}
                />
            </CreateShippingAccountContextProvider>
        </ShippingAccountProvider>
    );
});
