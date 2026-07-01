import { TemporaryRecieptBillProvider } from 'core-modules'
import { observer } from 'mobx-react'
import { useTranslation } from 'react-i18next'
import { FilterTempReceiptBIllToolbarCustom } from './list/temporary-receipt-bill/filter-order-toolbar-custom'
import { ListTempReceiptBill } from './list/temporary-receipt-bill/list-temp-bill'
import { TempReceiptTableTitle } from './list/temporary-receipt-bill/temp-receipt-table-title'

export const TemporaryReceipt = observer(() => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    return (
        <div className="w-full min-h-[300px]">
            <TemporaryRecieptBillProvider>
                <div className='w-full'>
                    <FilterTempReceiptBIllToolbarCustom />
                    <TempReceiptTableTitle />
                    <ListTempReceiptBill />
                </div>
            </TemporaryRecieptBillProvider>
        </div>
    )
})
