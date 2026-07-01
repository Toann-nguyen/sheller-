import { Modal } from "antd";
import { CreateTransferWithdrawalMoneyModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
    onClickSave?: () => void;
    data?: any;
    dataTransfer?: CreateTransferWithdrawalMoneyModel;
}

export const ModalConfirmAdvanceMoney = observer(({ setOpen, openModal, onClickSave, data }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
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
            className="custome-modal-confirmation"
        >
            <ContentModal
                onCloseModal={setOpen}
                onClickSave={onClickSave!}
                data={data}
            />
        </Modal>
    )
});

interface IProps2 {
    onCloseModal: (value: boolean) => void;
    onClickSave: () => void;
    data?: any;
}
const ContentModal = ({ onCloseModal, onClickSave, data }: IProps2) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
    return (
        <div className='flex flex-col w-full h-ful' onClick={e => e.stopPropagation()}>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('notification')}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className='p-4 flex flex-col items-center'>
                <div className="flex gap-1 pb-3 items-center">
                    <IconBase icon='verified-outline' size='24' color={Colors.green[500]} />
                </div>
                <span className='text-md'>{t('the_system_has_automatically_generated_payment_vouchers')}</span>
                <div className="text-md text-blue-400">{data?.expense_sheet?.code}</div>
            </div>
            <div className='flex flex-row justify-center gap-[10px] items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100'>
                <ButtonBase
                    size="xs"
                    label={t('transfer_later')!}
                    template="ActionBlueOutline"
                    onClick={() => {
                        onCloseModal(false)
                        // clearData()
                    }}
                    type="reset"
                    className="w-[140px] flex justify-center"
                />
                <ButtonBase
                    size="small"
                    label={t('transfer_money')!}
                    template="ActionBlue"
                    onClick={() => {
                        // onComplete()
                        onClickSave()
                    }}
                    type="submit"
                    className="w-[140px] flex justify-center"
                />
            </div>
        </div>
    )
}