import { Modal } from "antd";
import { CreateAdvanceRefundMoneyModel } from "core-model";
import { useCreateAdvanceRefundMoneyContext, useManagementAdvanceMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ReactToPrint from "react-to-print";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { AdvanceTransferMoneyContent } from "../modal-transfer-advance-money/advance-transfer-money-content";
import './modal-advance-expense-bill-detail.css';

interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
}
export const ModalAdvanceExpenseBillDetail = observer(({ setOpen, openModal }: IProps) => {
    const { clearData, handleUpdateStatus } = useCreateAdvanceRefundMoneyContext()
    const { itemUpdate, step, setStep, setItemUpdate, } = useManagementAdvanceMoneyContext()

    const handleCloseModal = async (e) => {
        e.preventDefault()
        if (step !== 4) {
            setItemUpdate(new CreateAdvanceRefundMoneyModel)
        }
        await setOpen(false)
    }
    return (
        <Modal
            closable={false}
            open={openModal !== undefined}
            style={{ height: '100vh' }}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="custome-modal-advance-expense-bill-detail print"
        >
            <ContentModal
                onCloseModal={setOpen}
                handleCloseModal={handleCloseModal}
            />
        </Modal>
    )
});

const ContentModal = observer(({ onCloseModal, handleCloseModal }) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
    const [openPrintModal, setOpenPrintModal] = useState(false)

    const componentRef = useRef<any>();
    return (
        <div className='flex flex-col w-full h-full ' onClick={e => e.stopPropagation()}>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b p-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t("expense_bill_detail")}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className="w-full h-full pt-5 flex justify-center bg-gray-50 overflow-y-auto">
                <div className="w-[460px] flex-none relative">
                    <AdvanceTransferMoneyContent refObject={componentRef} />
                </div>
            </div>
            <div className="flex justify-end items-center gap-3 px-3 py-2.5">
                <ReactToPrint
                    trigger={() => <ButtonBase label={t("print_expense_bill")!}
                        iconLeft='printer-outline' size='xs'
                        template='ActionBlueNoBorder'
                        onClick={() => {
                            setOpenPrintModal(true)
                        }}
                    />}
                    content={() => componentRef.current}
                />

                <ButtonBase
                    label={t("close")!}
                    iconLeft='close-outline'
                    size='small'
                    template='ActionBlue'
                    onClick={async (e) => {
                        await handleCloseModal(e)
                    }}
                />
            </div>
        </div>
    )
})