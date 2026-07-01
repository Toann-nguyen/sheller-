import { TemporaryExpenseBillProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { FilterTempExpenseBIllToolbarCustom } from './temporary-expenditure-bill/filter-order-toolbar-custom';
import { ListTempExpenseBill } from './temporary-expenditure-bill/list-temp-bill';
import { TempExpenseTableTitle } from './temporary-expenditure-bill/temp-receipt-table-title';

export const TemporaryExpenditure = observer(() => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    return (
        <div className="w-full min-h-[300px]">
            <TemporaryExpenseBillProvider>
                <div className='w-full h-full'>
                    <FilterTempExpenseBIllToolbarCustom />
                    <TempExpenseTableTitle />
                    <ListTempExpenseBill />
                </div>
            </TemporaryExpenseBillProvider>
        </div>
    )
})
