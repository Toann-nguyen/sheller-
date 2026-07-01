import { StatusSortrOrderProcess } from "core-assets";
import { ProcessOrdersV3Context, ProcessOrdersV3ContextType, ProcessOrdersV3Provider } from "core-modules";
import { IOrderV3, STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ProcesssFilterDefault } from "../../components/processing/filter-default";
import { ItemOrder } from "../../components/processing/item-order";
import { ProcessFilterToobarCustom } from "./filter/filter-toobar-custom";
import { OrderAdvanceSort } from "./order-advance-header";
interface IProps {
    type: STATE_PROCESSING_ORDER_ASSIGN;
}
export const ProcessingList = observer(({ type }: IProps) => {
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
        <ProcessOrdersV3Provider state={type}>
            <BaseList2<IOrderV3, ProcessOrdersV3ContextType>
                // filter={<ShippingFilterContainer />}
                filterDefault={<ProcesssFilterDefault />}
                // header={<ShippingHeaderContainer context={ShippingContext} />}
                header={null}
                advanceHeader={<OrderAdvanceSort<IOrderV3, ProcessOrdersV3ContextType>
                    context={ProcessOrdersV3Context} dataSort={dataSort}
                />}
                filterToobarCustom={<ProcessFilterToobarCustom />}
                // create={<CreateShippingContainer context={ShippingContext} />}
                renderItem={(item, index) => <ItemOrder item={item} key={index} />}
                context={ProcessOrdersV3Context}
                label={t('label_orders') || ''}
                dataSort={dataSort}
            />
        </ProcessOrdersV3Provider>
    );
})