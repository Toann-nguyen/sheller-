import { InventoryContext, InventoryContextType, InventoryProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { StatusSortWarehouse } from 'core-assets';
import { INVENTORY_REASON_TYPE, InventoryListModel } from 'core-model';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { InventoryItem } from '../../components/inventory/inventory-item';
import { IventoryFilterAdvance } from './inventory-filter-advance';
import { IventoryFilterDefault } from './inventory-filter-default';

interface Iporps {
    type?: INVENTORY_REASON_TYPE
}

export const ListtingInventory = observer((props: Iporps) => {
    const [t, i18n, ready] = useTranslation('inventory');
    const dataSort = [
        {
            key: '-' + StatusSortWarehouse.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortWarehouse.created_at,
            label: t('created_at_old') || ''
        }
    ];
    return (
        <InventoryProvider type={props.type}>
            <BaseList2<InventoryListModel, InventoryContextType>
                filter={<IventoryFilterAdvance />}
                filterDefault={<IventoryFilterDefault />}
                context={InventoryContext}
                renderItem={(item, index) => (
                    <InventoryItem item={item} key={index} context={InventoryContext} />
                )}
                label={t('label_inventory_warehouse') || ''}
                dataSort={dataSort}
            />
        </InventoryProvider>
    );
});
