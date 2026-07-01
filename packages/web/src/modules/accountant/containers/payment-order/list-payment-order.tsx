
import { PaymentOrderContext, PaymentOrderContextType, PaymentOrderProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';

import { StatusSortBill } from 'core-assets';
import { PAYMENT_ORDER_APPROVE_STATUS, PaymentOrderModel } from 'core-model';
import { ItemPaymentOrder } from '../../components/payment-order/item-payment-order';
import { FitlerAdancePaymentOrder } from './filter/filter-advance';
import { PaymenrOrderFilerDefault } from './filter/filter-default';
interface IProps {
    types: PAYMENT_ORDER_APPROVE_STATUS
}
export const ListPaymentOrder = observer(({ types }: IProps) => {
    const [t, i18n, ready] = useTranslation('payment-order');

    const dataSort = [
        {
            key: '-' + StatusSortBill.created_at,
            label: t('creation_date_new_to_old') || ''
        },
        {
            key: '+' + StatusSortBill.created_at,
            label: t('creation_date_old_to_new') || ''
        }
    ];


    return (
        <PaymentOrderProvider type={types}>
            <BaseList2<PaymentOrderModel, PaymentOrderContextType>
                filter={<FitlerAdancePaymentOrder />}
                filterDefault={<PaymenrOrderFilerDefault />}
                context={PaymentOrderContext}
                renderItem={(item, index) => (
                    <ItemPaymentOrder item={item} key={index} />
                )}
                label={t('payment_request') || ''}
                dataSort={dataSort}
            />
        </PaymentOrderProvider>
    );
});
