import { Modal } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { AdvanceTransferMoneyContent } from "./advance-transfer-money-content";
import { AdvanceTransferMoneyContentRight } from "./advance-transfer-money-context-right";
import './modal-transfer-advance-money.css';

interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
}
export const ModalTransferAdvanceMoney = observer(({ setOpen, openModal }: IProps) => {

    return (
        <Modal
            closable={false}
            open={openModal !== undefined}
            style={{ height: '100vh' }}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="custome-modal-transfer-advance-money"
        >
            <ContentModal
                onCloseModal={setOpen}
            />
        </Modal>
    )
});
const ContentModal = ({ onCloseModal }) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })

    return (
        <div className='flex flex-col w-full h-full' onClick={e => e.stopPropagation()}>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b p-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t("transfer_money")}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className="w-full h-[calc(100%-52px)] flex ">
                <div className="w-[522px] flex-none pt-5 px-8 bg-gray-50 overflow-y-auto">
                    <AdvanceTransferMoneyContent />
                </div>
                <AdvanceTransferMoneyContentRight />
            </div>

        </div>
    )
}