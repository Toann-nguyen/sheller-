import { ApprovePaymentOrderContext, ApprovePaymentOrderProvider, PaymentOrderContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';

import { StatusSortPaymentOrder } from 'core-assets';
import { PaymentOrderModel } from 'core-model';
import { ItemPaymentOrderApprove } from '../components/approve-payment-order/item-payment-order-approve';
import { ApprovePaymenrOrderFilerDefault } from '../containers/approve-payment-order/filter-default';
import { ApprovePaymentOrderheader } from '../containers/approve-payment-order/header';
interface IProps {
}
export const ApprovePaymentRequest = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('payment-order');

    const dataSort = [
        {
            key: '-' + StatusSortPaymentOrder.created_at,
            label: t('creation_date_new_to_old') || ''
        },
        {
            key: '+' + StatusSortPaymentOrder.created_at,
            label: t('creation_date_old_to_new') || ''
        }
    ];


    return (
        <ApprovePaymentOrderProvider >
            <BaseList2<PaymentOrderModel, PaymentOrderContextType>
                filterDefault={<ApprovePaymenrOrderFilerDefault />}
                context={ApprovePaymentOrderContext}
                header={<ApprovePaymentOrderheader />}
                renderItem={(item, index) => (
                    <ItemPaymentOrderApprove item={item} key={index} />
                )}
                label={t('payment_request_approve') || ''}
                dataSort={dataSort}
            />
        </ApprovePaymentOrderProvider>
    );
});
