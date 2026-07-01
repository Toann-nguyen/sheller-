import { StatusSortrOrderProcess } from "core-assets";
import { WarehouseProcessOrderProvider, WarehouseSaleOrdersContext, WarehouseSaleOrdersContextType } from "core-modules";
import { IOrder, WAREHOUSE_PROCESSING_STATE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ProcesssFilterDefault } from "../../components/process-orders/filter-default";
import { ProcessFilterToobarCustom } from "../../components/process-orders/filter-toobar-custom";
import { ItemOrder } from "../../components/process-orders/item-order";
interface IProps {
    warehouse_processing_state: WAREHOUSE_PROCESSING_STATE;
}
export const ProcessingList = observer(({ warehouse_processing_state }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-process-order', { keyPrefix: 'list' });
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
        <WarehouseProcessOrderProvider warehouse_processing_state={warehouse_processing_state}>
            <BaseList2<IOrder, WarehouseSaleOrdersContextType>
                // filter={<ShippingFilterContainer />}
                filterDefault={<ProcesssFilterDefault />}
                // header={<ShippingHeaderContainer context={ShippingContext} />}
                header={null}
                filterToobarCustom={<ProcessFilterToobarCustom state={warehouse_processing_state}/>}
                // create={<CreateShippingContainer context={ShippingContext} />}
                renderItem={(item, index) => <ItemOrder context={WarehouseSaleOrdersContext} item={item} key={index} />}
                context={WarehouseSaleOrdersContext}
                label={t('label_orders') || ''}
                dataSort={dataSort}
            />
        </WarehouseProcessOrderProvider>
    );
})
