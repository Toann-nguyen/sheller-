import { AddressPOSContext, AddressPOSContextType, AddressPOSProvider } from 'core-modules';
import { IPOSCreate } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { StatusAdvance } from '../../../../../core/src/based/assets/static-data';
import { ItemAddressPOS } from '../components/item-address-pos';
import { AddressPOSCreateContainer } from '../containers/address-pos-create-container';
import { AddressPOSFilterDefaultContainer } from '../containers/address-pos-filter-default';
import { AddressPOSHeaderContainer } from '../containers/address-pos-header-container';

export const AddressPOSScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('address-pos');
    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('ascName') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('decsName') || ''
        }
    ];

    return (
        <AddressPOSProvider>
            <BaseList2<IPOSCreate, AddressPOSContextType>
                //filter={<ShippingFilterContainer/>}
                //filter={null}
                filterDefault={<AddressPOSFilterDefaultContainer context={AddressPOSContext} />}
                header={<AddressPOSHeaderContainer context={AddressPOSContext} />}
                create={<AddressPOSCreateContainer context={AddressPOSContext} />}
                renderItem={(item, index) => <ItemAddressPOS key={index} item={item} context={AddressPOSContext} />}
                context={AddressPOSContext}
                label={t('pos') || ''}
                dataSort={dataSort}
            />
        </AddressPOSProvider>
    );
});
