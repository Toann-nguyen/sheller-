
import { RefundDepositBillContext, RefundDepositBillFilterType, RefundDepositBillProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';

import { StatusSortRefundDeposit } from 'core-assets';
import { DepositStatus, RefunđepositModel } from 'core-model';
import { ItemCancelDeposit } from '../../components/refund-deposit/item-cancel-deposit';
import { ItemDeposit } from '../../components/refund-deposit/item-deposit';
import { ItemNotDeposit } from '../../components/refund-deposit/item-not-deposit';
import { ItemRefund } from '../../components/refund-deposit/item-refund';
import { ItemShowAll } from '../../components/refund-deposit/item-show-all';
import { TitleCancel } from '../../components/refund-deposit/title-cancel';
import { TitleDeposit } from '../../components/refund-deposit/title-deposit';
import { TitleNotDeposit } from '../../components/refund-deposit/title-not-deposit';
import { TitleRefund } from '../../components/refund-deposit/title-refund';
import { TitleShowAll } from '../../components/refund-deposit/title-show-all';
import { FilterAdvanceTabAll } from './filter/filter-advanced-tab-all';
import { FilterAdvanceTabUnAll } from './filter/filter-advanced-tab-unall';
import { RefundDepositBillFilterDefault } from './filter/filter-default';
interface IProps {
    type: DepositStatus
}
export const ListingRefundDepositScreen = observer(({ type }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: "refund_deposit" });

    const dataSort = [
        {
            key: '-' + StatusSortRefundDeposit.maturity_at,
            label: t('submission_date_asc') || ''
        },
        {
            key: '+' + StatusSortRefundDeposit.maturity_at,
            label: t('submission_date_desc') || ''
        },
        {
            key: '-' + StatusSortRefundDeposit.refund_at,
            label: t('completion_date_asc') || ''
        },
        {
            key: '+' + StatusSortRefundDeposit.refund_at,
            label: t('completion_date_desc') || ''
        },
    ];

    const renderAdvance = (type) => {
        switch (type) {
            case DepositStatus.NOT_DEPOSIT:
                return <FilterAdvanceTabUnAll />
            case DepositStatus.DEPOSIT:
                return <FilterAdvanceTabUnAll />
            case DepositStatus.REFUNDED:
                return <FilterAdvanceTabUnAll />
            case DepositStatus.CANCELLED:
                return <FilterAdvanceTabUnAll />
            case DepositStatus.ALL:
                return <FilterAdvanceTabAll />
            default:
                return <div></div>
        }
    }

    const returnItemDeposit = (item, index, type) => {
        switch (type) {
            case DepositStatus.NOT_DEPOSIT:
                return <ItemNotDeposit item={item} key={index} />
            case DepositStatus.DEPOSIT:
                return <ItemDeposit item={item} key={index} />
            case DepositStatus.REFUNDED:
                return <ItemRefund item={item} key={index} />
            case DepositStatus.CANCELLED:
                return <ItemCancelDeposit item={item} key={index} />
            case DepositStatus.ALL:
                return <ItemShowAll item={item} key={index} />
            default:
                return <div></div>
        }
    }
    const returnTitle = (type) => {
        switch (type) {
            case DepositStatus.NOT_DEPOSIT:
                return <TitleNotDeposit />
            case DepositStatus.DEPOSIT:
                return <TitleDeposit />
            case DepositStatus.REFUNDED:
                return <TitleRefund />
            case DepositStatus.CANCELLED:
                return <TitleCancel />
            case DepositStatus.ALL:
                return <TitleShowAll />
            default:
                return null
        }
    }

    return (
        <RefundDepositBillProvider type={type}>
            <BaseList2<RefunđepositModel, RefundDepositBillFilterType>
                filter={renderAdvance(type)}
                filterDefault={<RefundDepositBillFilterDefault />}
                context={RefundDepositBillContext}
                renderItem={(item, index) => {
                    return returnItemDeposit(item, index, type)
                }}
                renderTitle={returnTitle(type)}
                label={t('order_or_contract') || ''}
                dataSort={dataSort}
            />
        </RefundDepositBillProvider>
    );
});

