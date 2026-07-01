import { StatusWarehouse } from 'core-assets';
import { CreateWareHousesContextProvider, ListWarehousesContext, ListWarehousesContextType, ListWarehousesProvider } from 'core-modules';
import { CreateWarehousesModel } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemWarehouse } from '../components/item-warehouse';
import { CreateWarehouseContainer } from '../containers/warehouse-list/create-warehouses';
import { ListWarehouseFilterDefaultContainer } from '../containers/warehouse-list/list-warehouse-filter-default';
import { ListWarehouseHeaderContainer } from '../containers/warehouse-list/list-warehouse-header';

export const WarehouseScreen = observer(() => {
    const [t] = useTranslation('warehouse', { keyPrefix: 'list_warehouse' });
    const dataSort = [
        {
            key: '+' + StatusWarehouse.name,
            label: t('nameZA') || ''
        },
        {
            key: '-' + StatusWarehouse.name,
            label: t('nameAZ') || ''
        },
    ];

    return (
        <ListWarehousesProvider>
            <BaseList2<CreateWarehousesModel, ListWarehousesContextType>
                filterDefault={<ListWarehouseFilterDefaultContainer />}
                header={<ListWarehouseHeaderContainer context={ListWarehousesContext} />}
                create={
                    <CreateWareHousesContextProvider>
                        <CreateWarehouseContainer context={ListWarehousesContext} />
                    </CreateWareHousesContextProvider>
                }
                renderItem={(item, index) => <ItemWarehouse key={index} item={item} context={ListWarehousesContext} />}
                context={ListWarehousesContext}
                label={t('warehouse') || ''}
                dataSort={dataSort}
            />
        </ListWarehousesProvider>
    );
});
