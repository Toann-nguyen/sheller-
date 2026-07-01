import { StatusSortWarehouse } from 'core-assets';
import { OrderWarehouseModel } from 'core-model';
import { CreateOrderWarehouseProvider, OrderWarehouseListContext, OrderWarehouseListContextType, OrderWarehouseListProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { CreateOrderContainer } from '../containers/warehouse-order/create-order';
import { ItemOrder } from '../containers/warehouse-order/item-order';
import { OrderFilterAdvance } from '../containers/warehouse-order/order-filter-advance';
import { OrderFilterDefaultContainer } from '../containers/warehouse-order/order-filter-default';
import { OrderHeaderContainer } from '../containers/warehouse-order/order-header';

export const WarehouseOrderScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'order_list' });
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
        <OrderWarehouseListProvider>
            <BaseList2<OrderWarehouseModel, OrderWarehouseListContextType>
                filter={<OrderFilterAdvance />}
                filterDefault={<OrderFilterDefaultContainer />}
                header={<OrderHeaderContainer context={OrderWarehouseListContext} />}
                create={
                    <CreateOrderWarehouseProvider context={OrderWarehouseListContext}>
                        <CreateOrderContainer context={OrderWarehouseListContext} />
                    </CreateOrderWarehouseProvider>}
                context={OrderWarehouseListContext}
                renderItem={(item, index) => <ItemOrder key={index} item={item} context={OrderWarehouseListContext} />}
                label={t('order_list_label') || ''}
                dataSort={dataSort}
            />
        </OrderWarehouseListProvider>
    );
});
