import { CodAndFeeReconciliationContext, CodAndFeeReconciliationProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { StatusSortShipping } from 'core-assets';
import { FEE_CHECK_BILL_STATUS } from 'core-model';
import { FilterToolbar } from './filter/filter-toolbar';
import { SearchingTool } from './filter/seraching-tool';
import { ListScrollBillOflading } from './list-scroll-bill';

interface IProps {
    status: FEE_CHECK_BILL_STATUS
}
export const ListControllingBills = observer(({ status }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping');

    const dataSort = [
        {
            key: '-' + StatusSortShipping.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortShipping.created_at,
            label: t('created_at_old') || ''
        }
    ];
    return (
        <CodAndFeeReconciliationProvider status={status}>
            <div className='w-full h-full flex flex-col'>
                <SearchingTool
                    dataSort={dataSort}
                    context={CodAndFeeReconciliationContext}
                />
                <FilterToolbar context={CodAndFeeReconciliationContext} />
                <ListScrollBillOflading
                    context={CodAndFeeReconciliationContext}
                />
            </div>
        </CodAndFeeReconciliationProvider>
    );
});
