import { useCreateAccountTypeContext, useManagementAdvanceMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { PrintAdvanceBillModal } from "src/modules/accountant/containers/advance-refund-money/modal-print-bill/print-advance-bill-modal";
import { ButtonBase } from "web-components";

export const HeaderCreateAdvanceRefundMoney = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });
    const [openPrintModal, setOpenPrintModal] = useState(false)
    const { step, itemUpdate } = useManagementAdvanceMoneyContext()
    const { data } = useCreateAccountTypeContext()

    return (
        <>
            <div className='w-full h-12 flex-none flex flex-row justify-between px-3 border-b border-gray-100 items-center '>
                <span className='font-medium text-llg'>{t('header')}</span>
                {step !== 1 && <ButtonBase label={t("print_advance_slip")!}
                    iconLeft='printer-outline' size='xs'
                    template='ActionBlueNoBorder'
                    onClick={() => {
                        // if (data.type != undefined) {
                        setOpenPrintModal(true)
                        // }
                    }}
                />}
            </div>
            <PrintAdvanceBillModal
                isOpen={openPrintModal}
                data={itemUpdate}
                onClose={(value) => setOpenPrintModal(value)}
            />
        </>
    );
})