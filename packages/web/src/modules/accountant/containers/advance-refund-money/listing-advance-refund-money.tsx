import { AdvanceRefundMoneyContext, AdvanceRefundMoneyContextType, AdvanceRefundMoneyProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';

import { StatusSortWarehouse } from 'core-assets';
import { ADVANCE_REFUND_MONEY_STATUS, AdvanceRefundMoneyModel } from 'core-model';
import { TitleListAdvanceRefundMoney } from '../../components/advance-refund-money/title-list-advance-refund-money';
import { AdvanceRefundMoneyFilterContainer } from './advance-refund-money-filter-container';
import { ItemAdvanceRefundMoney } from './item-advance-refund-money';
interface IProps {
    types: ADVANCE_REFUND_MONEY_STATUS
}
export const ListingAdvanceRefundMoney = observer(({ types }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });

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

    const renderAdvanceFilter = (context) => {
        if (types === ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE || types === ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT) {
            return <AdvanceRefundMoneyFilterContainer context={context} status={types}/>;
        }
        return null;
    }

    return (
        <AdvanceRefundMoneyProvider types={types}>
            <BaseList2<AdvanceRefundMoneyModel, AdvanceRefundMoneyContextType>
                // filter={<AdvanceRefundMoneyFilterContainer context={AdvanceRefundMoneyContext}/>}
                filterDefault={renderAdvanceFilter(AdvanceRefundMoneyContext)}
                context={AdvanceRefundMoneyContext}
                renderTitle={<TitleListAdvanceRefundMoney type={types} />}
                // renderEmpty={}
                renderItem={(item, index) => (
                    <ItemAdvanceRefundMoney type={types} item={item} context={AdvanceRefundMoneyContext} />
                )}
                label={t('label_advance_refund') || ''}
                dataSort={dataSort}
            />
        </AdvanceRefundMoneyProvider>
    );
});
