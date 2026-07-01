

import { ApproveAdvancedOrderContext, ApproveAdvancedOrderContextType, ApproveAdvancedOrderProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';

import { StatusSortAdvanceOrderMoney } from 'core-assets';
import { AdvanceRefundMoneyModel } from 'core-model';
import { ItemAdvancedOrderApprove } from '../components/approve-advanced-order/item-advanced-order-approve';
import { ApproveAdvancedOrderFilerDefault } from '../containers/approve-advanced-order/filter-default';
import { ApproveAdvancedOrderheader } from '../containers/approve-advanced-order/header';
interface IProps {
}
export const ApproveAdvanceRequest = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });

    const dataSort = [
        {
            key: '-' + StatusSortAdvanceOrderMoney.return_advances_due_date,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortAdvanceOrderMoney.return_advances_due_date,
            label: t('created_at_old') || ''
        }
    ];
    return (
        <ApproveAdvancedOrderProvider >
            <BaseList2<AdvanceRefundMoneyModel, ApproveAdvancedOrderContextType>
                filterDefault={<ApproveAdvancedOrderFilerDefault />}
                context={ApproveAdvancedOrderContext}
                header={<ApproveAdvancedOrderheader />}
                renderItem={(item, index) => (
                    <ItemAdvancedOrderApprove item={item} key={index} />
                )}
                label={t('request_approve') || ''}
                dataSort={dataSort}
            />
        </ApproveAdvancedOrderProvider>
    );
});


