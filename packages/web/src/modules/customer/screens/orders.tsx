import { StatusSortrOrderProcess } from "core-assets";
import { CustomerOrdersContext, CustomerOrdersContextType, CustomerOrdersProvider } from "core-modules";
import { IOrder } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemOrder } from "../components/orders/item-order";
import { OrderFilterDefault } from "../containers/orders/filter-default";

export const OrdersScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('process_order', { keyPrefix: 'list' });
    const dataSort = [
        {
            key: '-' + StatusSortrOrderProcess.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.created_at,
            label: t('created_at_old') || ''
        },
        {
            key: '-' + StatusSortrOrderProcess.payment_date,
            label: t('payment_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.payment_date,
            label: t('payment_at_old') || ''
        }
    ];
    return (
        <CustomerOrdersProvider>
            <BaseList2<IOrder, CustomerOrdersContextType>
                // filter={<ShippingFilterContainer />}
                filterDefault={<OrderFilterDefault />}
                // header={<ShippingHeaderContainer context={ShippingContext} />}
                header={null}
                // create={<CreateShippingContainer context={ShippingContext} />}
                renderItem={(item, index) => <ItemOrder item={item} key={index} />}
                context={CustomerOrdersContext}
                label={t('label_orders') || ''}
                dataSort={dataSort}
            />
        </CustomerOrdersProvider>
    );
})